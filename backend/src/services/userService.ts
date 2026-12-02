import { userModel } from "../models/userModel";
import bcrypt from "bcrypt"
import JWT from 'jsonwebtoken'
import { orderModel } from "../models/orderModel";

interface registerparams {
    firstName:string;
    lastName:string;
    email:string;
    password:string;
}

export const register = async ({firstName,lastName,password,email}:registerparams) => {
   
    const findUser = await userModel.findOne({email})

    if(findUser) {
        return {data:{message:"user already exists! "},statusCode:400}
    }
    const hashedPassWord = await bcrypt.hash(password,10)
    const newUser = new userModel({email,firstName,lastName,password:hashedPassWord})
    newUser.save()
    

    return {data:generateJWT({firstName,lastName,email}),statusCode:200};
}

interface loginParams {
    email:string;
    password:string
}

export const login = async ({email, password}:loginParams) =>{

    const findUser = await userModel.findOne({email})

    if(!findUser){
        return{data:"incorrect email or password",statusCode:400}
    }
    const passwordMatch = await bcrypt.compare(password,findUser.password)
    if(passwordMatch){
        return {data:generateJWT({email , firstName:findUser.firstName,lastName:findUser.lastName}),statusCode:200};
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

const generateJWT = (data: any ) =>{
    return JWT.sign(data,process.env.JWT_SECRET || "")

}
