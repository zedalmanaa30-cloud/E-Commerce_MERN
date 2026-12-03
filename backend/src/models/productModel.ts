import mongoose, { Schema, Document } from "mongoose";

export interface IColor {
    key: string;    
    label: string;  
    hex: string;   
}

export interface IProduct extends Document {
    title: string;
    description: string;
    images: Map<string, string>;
    price: number;
    stock: number;
    colors: IColor[];
    sizes: string[];
}

const colorSchema = new Schema<IColor>(
    {
        key: { type: String, required: true, lowercase: true, trim: true, match: [/^[a-z0-9_-]+$/, "مفتاح اللون يجب أن يكون حروفا إنجليزية صغيرة أو أرقاما"] },
        label: { type: String, required: true, trim: true },
        hex: { type: String, required: true, match: [/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "كود اللون غير صالح"] },
    },
    { _id: false }
);

const productSchema = new Schema<IProduct>({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    images: { type: Map, of: String, required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
    colors: {
        type: [colorSchema],
        required: true,
        validate: {
            validator: (v: IColor[]) => v.length > 0,
            message: "المنتج يجب أن يحتوي على لون واحد على الأقل",
        },
    },
    sizes: {
        type: [String],
        required: true,
        validate: {
            validator: (v: string[]) => v.length > 0,
            message: "المنتج يجب أن يحتوي على مقاس واحد على الأقل",
        },
    },
});


productSchema.pre("validate", function () {
    const colorKeys = this.colors.map((c) => c.key);
    const imageKeys = Array.from(this.images.keys());

    const duplicateColors = colorKeys.filter((k, i) => colorKeys.indexOf(k) !== i);
    const missingImages = colorKeys.filter((k) => !imageKeys.includes(k));
    const unknownImages = imageKeys.filter((k) => !colorKeys.includes(k));

    if (duplicateColors.length > 0) {
        throw new Error(`ألوان مكررة: ${duplicateColors.join(", ")}`);
    }
    if (missingImages.length > 0) {
        throw new Error(`ألوان بلا صور: ${missingImages.join(", ")}`);
    }
    if (unknownImages.length > 0) {
        throw new Error(`صور بلا ألوان: ${unknownImages.join(", ")}`);
    }

});

const productModel = mongoose.model<IProduct>("Product", productSchema);
export default productModel;