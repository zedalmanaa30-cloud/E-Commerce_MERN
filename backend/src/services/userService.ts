import { userModel } from "../models/userModel";
import bcrypt from "bcrypt"
import JWT from 'jsonwebtoken'
import { isValidObjectId } from "mongoose";
import { DEFAULT_ORDER_STATUS, OrderStatus, orderModel } from "../models/orderModel";
import productModel from "../models/productModel";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface registerparams {
    firstName:string;
    lastName:string;
    email:string;
    password:string;
}

export const register = async ({firstName,lastName,password,email}:registerparams) => {

    if(typeof firstName !== "string" || typeof lastName !== "string" || typeof email !== "string" || typeof password !== "string"){
        return {data:{message:"يرجى تعبئة جميع الحقول"},statusCode:400}
    }
    const cleanFirstName = firstName.trim()
    const cleanLastName = lastName.trim()
    const cleanEmail = email.trim().toLowerCase()

    if(cleanFirstName.length < 2){
        return {data:{message:"الاسم الاول يجب ألا يقل عن حرفين"},statusCode:400}
    }
    if(cleanLastName.length < 2){
        return {data:{message:"الاسم الاخير يجب ألا يقل عن حرفين"},statusCode:400}
    }
    if(!emailRegex.test(cleanEmail)){
        return {data:{message:"البريد الالكتروني غير صالح"},statusCode:400}
    }
    if(password.length < 6){
        return {data:{message:"كلمة المرور يجب ألا تقل عن 6 محارف"},statusCode:400}
    }
   
    const findUser = await userModel.findOne({email:cleanEmail})

    if(findUser) {
        return {data:{message:"هذا البريد الالكتروني مسجل مسبقا"},statusCode:400}
    }
    const hashedPassWord = await bcrypt.hash(password,10)
    const newUser = new userModel({email:cleanEmail,firstName:cleanFirstName,lastName:cleanLastName,password:hashedPassWord})
    await newUser.save()
    

    return {data:generateJWT({firstName:cleanFirstName,lastName:cleanLastName,email:cleanEmail}),statusCode:200};
}

interface loginParams {
    email:string;
    password:string
}

export const login = async ({email, password}:loginParams) =>{

    if(typeof email !== "string" || typeof password !== "string" || !email || !password){
        return{data:"incorrect email or password",statusCode:400}
    }
    const cleanEmail = email.trim().toLowerCase()

    const findUser = await userModel.findOne({email:cleanEmail})

    if(!findUser){
        return{data:"incorrect email or password",statusCode:400}
    }
    const passwordMatch = await bcrypt.compare(password,findUser.password)
    if(passwordMatch){
        return {data:generateJWT({email:cleanEmail , firstName:findUser.firstName,lastName:findUser.lastName}),statusCode:200};
    }

    return{data:"incorrect email or password",statusCode:400}
}
interface GetMyOrdersParams {
    userId:string;
}
export const getMyOrders = async ({userId}:GetMyOrdersParams) =>{
    try{
        return {data: await orderModel.find({userId}),statusCode:200};
    }
    catch(err){
        throw err;
    }

}

// ---------- خاص بالأدمن ----------

// جميع الطلبات (الأحدث أولا)
export const getAllOrders = async () => {
    const orders = await orderModel.find().sort({ createdAt: -1 });
    return { data: orders, statusCode: 200 };
}

interface UpdateOrderStatusParams {
    orderId: string;
    status: string;
}
export const updateOrderStatus = async ({ orderId, status }: UpdateOrderStatusParams) => {
    if (!isValidObjectId(orderId)) {
        return { data: "معرف الطلب غير صالح", statusCode: 400 };
    }
    // المسموح فقط: تأكيد أو إلغاء (لا يمكن إرجاع الطلب إلى "قيد التنفيذ")
    const allowedTargets: OrderStatus[] = ["تم التأكيد", "ملغي"];
    if (typeof status !== "string" || !allowedTargets.includes(status as OrderStatus)) {
        return { data: "حالة الطلب غير صالحة", statusCode: 400 };
    }

    // التحديث ينجح فقط إذا كان الطلب ما زال "قيد التنفيذ" (القرار نهائي ولا رجعة فيه)
    // نشمل الطلبات القديمة التي لا يوجد فيها حقل status أصلا
    const order = await orderModel.findOneAndUpdate(
        {
            _id: orderId,
            $or: [{ status: DEFAULT_ORDER_STATUS }, { status: { $exists: false } }],
        },
        { status },
        { new: true, runValidators: true }
    );
    if (!order) {
        const exists = await orderModel.exists({ _id: orderId });
        if (!exists) {
            return { data: "الطلب غير موجود", statusCode: 404 };
        }
        return { data: "تم اتخاذ قرار بشأن هذا الطلب مسبقا ولا يمكن تغييره", statusCode: 409 };
    }
    // إلغاء الطلب يعيد الكمية إلى المخزون (يحدث مرة واحدة فقط لأن القرار نهائي)
    if (status === "ملغي") {
        for (const item of order.orderItems) {
            if (item.productId) {
                await productModel.updateOne({ _id: item.productId }, { $inc: { stock: item.quantity } });
            }
        }
    }
    return { data: order, statusCode: 200 };
}

const generateJWT = (data: any ) =>{
    return JWT.sign(data,process.env.JWT_SECRET || "",{expiresIn:"30d"})

}