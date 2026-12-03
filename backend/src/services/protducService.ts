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
                black:'https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/936038066_1459192776415815_4031191097443198800_n.jpg?stp=dst-jpg_tt6&cstp=mx1085x1450&ctp=p526x296&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=QdQsruldOdIQ7kNvwHdxXjh&_nc_oc=Ado9osj-2fXU12DgotindQ1O8CsTrZmYVczrnMxc9SR2n6Pi4D62QlCG7oCdqYsiHjI&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=SdP9DzaIO_25eQNloCdQXw&_nc_ss=7b3a8&oh=00_AQVeq6TjDeAlW01m9am3PZXvBJJIOFbdgVmiq5mEO5rn9A&oe=6B16FCD1'
            },
            colors:[
                {key:'black',label:'اسود',hex:'#111111'}
            ],
            sizes:['S','M','L','XL'],
            price:100,
            stock:10
        },
        {
            title:'بنطال',
            description:'بنطال مريح بخامة رائعة ',
            images:{
                white:'https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/935653956_1460201052981654_194740722731696495_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x1448&ctp=p526x296&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=GCgQFmjtdlsQ7kNvwGSfdzx&_nc_oc=AdoNUaN6nIqwfM0VRzI5f0GqnEnM2d1dwZcux9Y0QQttWBCd01okmRc1xHHcO0aUteQ&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=1WgOy6KDeYC2go8yIiYTMA&_nc_ss=7b3a8&oh=00_AQV-L1IxzppH2x76nlofXddkhCLjUu8HJ2ysXsPkJpwzrg&oe=6B16C7E4'
            },
            colors:[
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
                black:'https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/931681686_1460239629644463_6390851758379626750_n.jpg?stp=dst-jpg_tt6&cstp=mx771x960&ctp=s590x590&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=RCnnNHr_pCEQ7kNvwGg8_yb&_nc_oc=AdpsbwxsfESOftNKS9V8b-WBLaWaZ5GiovHV5p7tKuuiHCACNCIlyMncmq0G5g8WI4Y&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=titMp_zlCgGj2NIQsZFYDg&_nc_ss=7b3a8&oh=00_AQVBnXVI8MVpzuoGN_hTjVfSKlxNLAyjHIXgo-4GT-xrQg&oe=6B16D909',
                white:'https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/930082961_1460239689644457_4025761581163763087_n.jpg?stp=dst-jpg_tt6&cstp=mx771x960&ctp=s771x960&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=1vvqAJTkICcQ7kNvwGWfpqi&_nc_oc=Adp_K8--CFHTyhbK-RKea-WD-pc17b3Lgf4LAk2vIiMl2KCREOghFrHs8E98HJQDUwo&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=B3Y0iS4eSAdSGSPOS3mQVw&_nc_ss=7b3a8&oh=00_AQW1M0D8hvTZ6jNmaEUNlyO-DDDneBnVcARB8cKnQbBLjA&oe=6B16F4FC'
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