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
            title:'بيجامة',
            description:'بيجامة شتوية ',
            images:{
                black:'/images/im1.png',
                white:'/images/im2.png'
            },
            colors:[
                {key:'black',label:'اسود',hex:'#111111'},
                {key:'white',label:'ابيض',hex:'#ffffff'}

            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        },
        {
            title:'بنطال',
            description:'طقم مخمل بخامة رائعة',
            images:{
                grey:'https://scontent-ams4-1.xx.fbcdn.net/v/t39.99422-6/887924410_3563834557122530_7088915481057972974_n.png?stp=dst-jpg_tt6&cstp=mx896x1200&ctp=s590x590&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=2BFsaIe2uUkQ7kNvwFbaqdf&_nc_oc=Adr3wxnY0s_RMp0GXhRhAuH6FZ6b4RIPUT1oc8F_-s28PjUSMZ27zbTJjcWTCgZHg84&_nc_zt=14&_nc_ht=scontent-ams4-1.xx&_nc_gid=ahab_Vz0WcFsQirIwPfx-w&_nc_ss=7b3a8&oh=00_AQUMstqUvIoFO449y7f4WsR-c2HNSf8-KRUQWW_hNJyRVw&oe=6B199D99',
                white:'https://scontent-ams2-1.xx.fbcdn.net/v/t39.99422-6/886475794_1453415526719635_1861755357382948218_n.png?stp=dst-jpg_tt6&cstp=mx1080x1440&ctp=s1080x1440&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=TDENcoZ6mOoQ7kNvwFteIhk&_nc_oc=AdooRxRDyYGDT1uojz5aJNxfU2GTBBB_N8lPR9EgyxteHpJGgI9OA8UlW1mE70nEL-g&_nc_zt=14&_nc_ht=scontent-ams2-1.xx&_nc_gid=oD5NZz0hIukeKIx70LT9Ew&_nc_ss=7b3a8&oh=00_AQXC6pckY5_fFawes-ZJIyMfmexpYNfCwta8sF8nTcsX_g&oe=6B19A1E0'
            },
            colors:[
                {key:'grey',label:'رمادي',hex:'#504f4f'},
                {key:'white',label:'ابيض',hex:'#ffffff'}

            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        },
        {
            title:'بيجامة',
            description:'بيجامة واسعة مريحة للارتداء اليومي',
            images:{
                grey:'https://scontent-ams2-1.xx.fbcdn.net/v/t39.99422-6/865041133_2545732562592384_8154710847302362716_n.png?stp=dst-jpg_tt6&cstp=mx848x1264&ctp=s848x1264&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=MXv-vf8fhUgQ7kNvwFmMf3E&_nc_oc=AdoBMycoOzPSA7GtZDuscRFXoPlOa8q2jaqwP24doYn3l7Ijb9d8LEP9D-lkZRRiKIs&_nc_zt=14&_nc_ht=scontent-ams2-1.xx&_nc_gid=D1pFJVT0C9nwZUqiVLVhbQ&_nc_ss=7b3a8&oh=00_AQVbZGKAGFyBdCsfGo-ZRyCMBpoM_cVcltMHDQwzyHU_Sg&oe=6B199B1B',
                white:'https://scontent-ams2-1.xx.fbcdn.net/v/t39.99422-6/864542627_1002499432884226_4988416004101876228_n.png?stp=dst-jpg_tt6&cstp=mx848x1264&ctp=s848x1264&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ELn22hGNOw4Q7kNvwFzN7pY&_nc_oc=AdqxHk5g95dQUNjVZmvByKdILB8mkD16SnswQ9OW_d_AAB4DdMZ5Ee1Wy91ennwcq_k&_nc_zt=14&_nc_ht=scontent-ams2-1.xx&_nc_gid=A7FDY0ypzHak4tFqipJRXQ&_nc_ss=7b3a8&oh=00_AQW9QF1BhEaODd9S6_fu-8RlTT15n2VjdSJnfuVEmzLbJA&oe=6B19A029'
            },
            colors:[
                {key:'grey',label:'رمادي',hex:'#504f4f'},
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