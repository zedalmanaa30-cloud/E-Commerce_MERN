import express from "express";
import { getAllProducts, updateProduct } from "../services/protducService";
import validateJWT, { ExtendedRequest } from "../middlewares/validateJWT";
import validateAdmin from "../middlewares/validateAdmin";

const router  = express.Router();
router.get('/',async (req,res) =>{
    try{
const products = await getAllProducts();
res.status(200).send(products);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})

// تعديل منتج (اسم / سعر / وصف) - للأدمن فقط
router.put('/:id',validateJWT,validateAdmin,async (req:ExtendedRequest,res) =>{
    try{
        const productId = String(req.params.id);
        const {title,price,description} = req.body;
        const {statusCode,data} = await updateProduct({productId,title,price,description});
        res.status(statusCode).send(data);
    }catch(err:any){
        if(err?.name === "ValidationError"){
            const message = Object.values(err.errors as Record<string,{message:string}>)
                .map((e) => e.message)
                .join(" - ");
            res.status(400).send(message);
            return;
        }
        console.error(err);
        res.status(500).send("something went wrong");
    }
})

export default router;