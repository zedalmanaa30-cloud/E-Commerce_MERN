import { isValidObjectId } from "mongoose";
import productModel from "../models/productModel";

export const getAllProducts = async () => {
    return await productModel.find();
}

interface UpdateProductParams {
    productId: string;
    title: unknown;
    price: unknown;
    description: unknown;
}

// تعديل الاسم والسعر والوصف فقط (خاص بالأدمن)
export const updateProduct = async ({ productId, title, price, description }: UpdateProductParams) => {
    if (!isValidObjectId(productId)) {
        return { data: "معرف المنتج غير صالح", statusCode: 400 };
    }
    if (typeof title !== "string" || typeof description !== "string" || typeof price !== "number") {
        return { data: "يرجى تعبئة جميع الحقول", statusCode: 400 };
    }
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (cleanTitle.length < 2) {
        return { data: "اسم المنتج يجب ألا يقل عن حرفين", statusCode: 400 };
    }
    if (!cleanDescription) {
        return { data: "وصف المنتج مطلوب", statusCode: 400 };
    }
    if (!Number.isFinite(price) || price <= 0) {
        return { data: "السعر يجب أن يكون رقما أكبر من 0", statusCode: 400 };
    }

    const product = await productModel.findByIdAndUpdate(
        productId,
        { title: cleanTitle, description: cleanDescription, price },
        { new: true, runValidators: true }
    );
    if (!product) {
        return { data: "المنتج غير موجود", statusCode: 404 };
    }
    return { data: product, statusCode: 200 };
}

export const seedInitialProducts = async () => {
    try{
    const products = [
        {
            title:'جاكيت',
            description:'قطعة مريحة للاستخدام اليومي بخامة ناعمة وقصّة متوازنة، تناسب الخروج والعمل على حد سواء.',
            images:{
                black:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8gedUR964bdCt6ojbv6_RymGvu444GlhDEReQ2ivlUg&s=10'
            },
            colors:[
                {key:'black',label:'اسود',hex:'#111111'}
            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        },
        {
            title:'قميص',
            description:'قميص عملي بقماش مريح يناسب مختلف المناسبات.',
            images:{
                white:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxn4s8KYkG7_BM6C0gfj7c9jVr9yKR-7YECa2Y1qkc6w&s=10'
            },
            colors:[
                {key:'white',label:'ابيض',hex:'#ffffff'}
            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        },
        {
            title:'بنطال',
            description:'بنطال بقصّة مستقيمة أنيقة يناسب الاستخدام اليومي.',
            images:{
                black:'https://antoniosclothing.com/cdn/shop/files/italian-straight-style-elegant-pants-4758974.webp?v=1773167893&width=5000',
                white:'https://mir-s3-cdn-cf.behance.net/project_modules/1400/68993788541761.5dd95dc31b698.jpg'
            },
            colors:[
                {key:'black',label:'اسود',hex:'#000000'},
                {key:'white',label:'ابيض',hex:'#ffffff'}
            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        }

    ];
    const existingProducts = await getAllProducts();
    if(existingProducts.length === 0){
        await productModel.insertMany(products);
        
    }
}   catch(err){
    console.error("Error seeding initial products:", err);
}
}