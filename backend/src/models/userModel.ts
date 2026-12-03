import mongoose,{Schema,Document} from "mongoose";

export interface IUser extends Document  {

    firstName:string;
    lastName:string;
    email:string;
    password:string;
}


const userSchema = new Schema<IUser> ({
    firstName:{type:String , required:true , trim:true , minlength:[2,"الاسم الاول يجب ألا يقل عن حرفين"]},
    lastName:{type:String , required:true , trim:true , minlength:[2,"الاسم الاخير يجب ألا يقل عن حرفين"]},
    email:{type:String , required:true , unique:true , lowercase:true , trim:true , match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"البريد الالكتروني غير صالح"]},
    password:{type:String , required:true}
    
})

export const userModel = mongoose.model<IUser>('User',userSchema);
