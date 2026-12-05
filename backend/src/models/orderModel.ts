import mongoose,{Schema,Document,ObjectId,Types} from "mongoose";

// حالات الطلب
export const ORDER_STATUSES = ["قيد التنفيذ","تم التأكيد","ملغي"] as const;
export type OrderStatus = typeof ORDER_STATUSES[number];
export const DEFAULT_ORDER_STATUS: OrderStatus = "قيد التنفيذ";

export interface IOrderItem {
    productId?:Types.ObjectId | undefined; // لإرجاع المخزون عند إلغاء الطلب
    productTitle:string;
    productImage:string;
    unitPrice:number;
    quantity:number;
    size:string;
    color:string;
    colorLabel?:string | undefined;
    colorHex?:string | undefined;
}
export interface IOrder extends Document {
    orderItems:IOrderItem[];
    total:Number;
    fullName:string;
    phoneNumber:string;
    address:string;
    userId:ObjectId|string;
    orderType:"توصيل"|"شحن";
    deleveryFee :number;
    shippingFee:number;
    status:OrderStatus;
    createdAt?:Date;
    updatedAt?:Date;
}
const OrderItemSchema:Schema = new Schema<IOrderItem>({
    productId:{type:Schema.Types.ObjectId,ref:"Product"},
    productTitle:{type:String,required:true},
    productImage:{type: String,required:true},
    unitPrice:{type:Number,required:true,min:0},
    quantity:{type:Number,required:true,min:1},
    size:{type:String,required:true},
    color:{type:String,required:true},
    colorLabel:{type:String},
    colorHex:{type:String}

})
const OrderSchema:Schema = new Schema<IOrder>({
    orderItems:{
        type:[OrderItemSchema],
        required:true,
        validate:{
            validator:(items:any[]) => items.length > 0,
            message:"الطلب يجب أن يحتوي على منتج واحد على الأقل"
        }
    },
    total:{type:Number,required:true,min:0},
    fullName:{type:String,required:true,trim:true,minlength:[6,"الاسم يجب أن يكون أكبر من 5 محارف"]},
    phoneNumber:{type:String,required:true,match:[/^\d{10}$/,"رقم الهاتف يجب أن يتكون من 10 أرقام"]},
    address:{type:String,required:true,trim:true},
    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    orderType:{type:String, enum :["توصيل","شحن"],required:true},
    deleveryFee:{type:Number,required:true,min:0},
    shippingFee:{type:Number,required:true,min:0},
    status:{type:String,enum:ORDER_STATUSES,default:DEFAULT_ORDER_STATUS,required:true}
},{timestamps:true});
export const orderModel = mongoose.model<IOrder>("Order",OrderSchema);