import express  from "express";
import { getAllOrders, getMyOrders, login, register, updateOrderStatus } from "../services/userService";
import { request } from "http";
import validateJWT, { ExtendedRequest } from "../middlewares/validateJWT";
import validateAdmin from "../middlewares/validateAdmin";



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

// ---------- مسارات الأدمن (محمية بـ validateJWT + validateAdmin) ----------
router.get('/admin/orders',validateJWT,validateAdmin,async (req:ExtendedRequest,res) =>{
    try{
        const {statusCode, data} = await getAllOrders();
        res.status(statusCode).send(data);
    }catch(err){
        console.error(err);
        res.status(500).send("something went wrong");
    }
})

router.patch('/admin/orders/:orderId/status',validateJWT,validateAdmin,async (req:ExtendedRequest,res) =>{
    try{
        const orderId = String(req.params.orderId);
        const {status} = req.body;
        const {statusCode, data} = await updateOrderStatus({orderId,status});
        res.status(statusCode).send(data);
    }catch(err){
        console.error(err);
        res.status(500).send("something went wrong");
    }
})

export default router;