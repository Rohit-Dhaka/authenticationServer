import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is requird"],
        unique:true
    },
    email:{
        type:String,
        required:[true,"email is required"]
    },
    password:{
        type:String,
        required: [true,"password is required"]
    },
    verified:{
        type:Boolean,
        default:false
    }
})


userSchema.pre('save' , async function (next){
    if(!this.isModified('password')) return;        
    this.password  = await bcrypt.hash(this.password , 10);    
    
})


const userModel = mongoose.model("users" , userSchema)
export default userModel;