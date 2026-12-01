import express from "express";
import { addItemToCart, Checkout, clearCart, deleteItemFromCart, getActiveCartForUser, updateItemInCart } from "../services/cartService";
import validateJWT,{ ExtendedRequest } from "../middlewares/validateJWT";
 

const router = express.Router();

router.get('/', validateJWT,async (req:ExtendedRequest, res) => {
    try{
    const userId = req.user._id;
    const cart = await getActiveCartForUser({userId , populateProduct:true});
    res.status(200).send(cart);
    }catch(err){
        res.status(500).send("something went wrong");
    }
},
);
router.post('/items', validateJWT,async(req:ExtendedRequest,res) =>{
    try{
 const userId = req?.user?._id;
 const {productId , quantity} = req.body;
 const response = await addItemToCart({userId,productId,quantity});
 res.status(response.statusCode).send(response.data);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})
router.put('/items',validateJWT,async(req:ExtendedRequest,res) =>{
    try{
    const userId = req?.user?._id;
    const {productId , quantity} = req.body;
    const response = await updateItemInCart({userId,productId,quantity});
    res.status(response.statusCode).send(response.data);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})
router.delete('/items/:productId',validateJWT,async(req:ExtendedRequest,res) =>{
    try{
    const userId = req?.user?._id;
    const {productId} = req.params;
    const response = await deleteItemFromCart({userId,productId});
    res.status(response.statusCode).send(response.data);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})
router.delete('/',validateJWT,async(req:ExtendedRequest,res) =>{
    try{
    const userId = req?.user?._id;
    const response = await clearCart({userId});
    res.status(response.statusCode).send(response.data);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})

router.post('/checkout',validateJWT,async(req:ExtendedRequest,res) =>{
    try{
        const userId = req?.user?._id;
        const {address} = req.body
        const response = await Checkout({userId ,address})
        res.status(response.statusCode).send(response.data);
    }catch(err){
        res.status(500).send("something went wrong");
    }
})
export default router;