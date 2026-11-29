import productModel from "../models/productModel";

export const getAllProducts = async () => {
    return await productModel.find();
}

export const seedInitialProducts = async () => {
    try{
    const products = [
        {title:'sadad',image:'image1.jpg',price:100,stock:10}

    ];
    const existingProducts = await getAllProducts();
    if(existingProducts.length === 0){
        await productModel.insertMany(products);
        
    }
}   catch(err){
    console.error("Error seeding initial products:", err);
}
}