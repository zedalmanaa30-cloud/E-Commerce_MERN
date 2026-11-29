import { NextFunction, Request, Response } from "express";
import JWT from "jsonwebtoken";
import { userModel } from "../models/userModel";

export interface ExtendedRequest extends Request {
    user?: any;
}


const validateJWT = (req:ExtendedRequest,res:Response,next:NextFunction) =>{
    const authorizationHeader = req.get('Authorization');
    if(!authorizationHeader) {
        res.status(403).send("Authorization header was not provided");
        return;
    }
    const token = authorizationHeader.split(' ')[1];
    if(!token){
        res.status(403).send("Bearer token not found ");
        return ;
    }
    JWT.verify(token,process.env.JWT_SECRET || "",async (err,payload) =>{
        if(err){
            res.status(403).send("Invalid token");
            return ;

        }
        if (!payload)
        {
            res.status(403).send("Invalid token");
            return;
        }
        const userPayload = payload as {
            email:string;
            firstName:string;
            lastName:string;
        };
        const user = await userModel.findOne({email:userPayload.email});
        req.user = user;
        next();
    })

}
export default validateJWT; 