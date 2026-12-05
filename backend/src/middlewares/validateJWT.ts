import { NextFunction, Request, Response } from "express";
import JWT from "jsonwebtoken";
import { userModel } from "../models/userModel";

export interface ExtendedRequest extends Request {
    user?: any;
}

// 401 = غير مسجّل أو توكن غير صالح/منتهي، و403 تبقى لـ "مسجّل لكن غير مصرح" (validateAdmin)
const validateJWT = (req:ExtendedRequest,res:Response,next:NextFunction) =>{
    const authorizationHeader = req.get('Authorization');
    if(!authorizationHeader) {
        res.status(401).send("Authorization header was not provided");
        return;
    }
    const token = authorizationHeader.split(' ')[1];
    if(!token){
        res.status(401).send("Bearer token not found");
        return ;
    }
    JWT.verify(token,process.env.JWT_SECRET || "",async (err,payload) =>{
        if(err || !payload){
            res.status(401).send("Invalid token");
            return ;
        }
        try{
            const userPayload = payload as {
                email:string;
                firstName:string;
                lastName:string;
            };
            const user = await userModel.findOne({email:userPayload.email});
            if(!user){
                res.status(401).send("User not found");
                return;
            }
            req.user = user;
            next();
        }catch(e){
            console.error(e);
            res.status(500).send("something went wrong");
        }
    })

}
export default validateJWT;
