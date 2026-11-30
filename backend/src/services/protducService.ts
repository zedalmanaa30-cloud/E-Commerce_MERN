import productModel from "../models/productModel";

export const getAllProducts = async () => {
    return await productModel.find();
}

export const seedInitialProducts = async () => {
    try{
    const products = [
        {title:'جاكيت',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8gedUR964bdCt6ojbv6_RymGvu444GlhDEReQ2ivlUg&s=10',price:100,stock:10},
        {title:'قميص',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxn4s8KYkG7_BM6C0gfj7c9jVr9yKR-7YECa2Y1qkc6w&s=10',price:100,stock:10},
        {title:'بنطال',image:'https://antoniosclothing.com/cdn/shop/files/italian-straight-style-elegant-pants-4758974.webp?v=1773167893&width=5000',price:100,stock:10}

    ];
    const existingProducts = await getAllProducts();
    if(existingProducts.length === 0){
        await productModel.insertMany(products);
        
    }
}   catch(err){
    console.error("Error seeding initial products:", err);
}
}