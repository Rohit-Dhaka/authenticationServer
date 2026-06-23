import mongoose from "mongoose";




const otpSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    otpHash:{
        type:String,
        required:[true,"otp is required"]        
    },
    email:{
        type:String,
        required:[true,"email is required"]
    }
})
const otpModel = mongoose.model("otps" , otpSchema)
export default otpModel;