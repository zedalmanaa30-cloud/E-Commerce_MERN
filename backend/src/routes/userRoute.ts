import express  from "express";
import { getMyOrders, login, register } from "../services/userService";
import { request } from "http";
import validateJWT, { ExtendedRequest } from "../middlewares/validateJWT";



const router = express.Router() ;

router.post('/register',async (request,response)=>{
    try{
    const  {firstName , lastName , password , email} = request.body;
    const {data,statusCode} = await register({firstName,lastName,email,password});
    response.status(statusCode).json(data)
    }catch(err){
        console.log(err)
        response.status(500).send("something went wrong");
    }
});

router.post('/login',async(request,response)=>{
    try{
    const {email,password} = request.body
    const {data,statusCode} = await login({email,password})
    response.status(statusCode).json(data)
    }catch(err){
        response.status(500).send("something went wrong");
    }
})

router.get('/my-orders',validateJWT,async (req:ExtendedRequest,res) =>{
     try{
        const userId = req.user._id;
        const {statusCode, data} = await getMyOrders({userId });
        res.status(statusCode).send(data);
        }catch(err){
            res.status(500).send("something went wrong");
        }
})


export default router;