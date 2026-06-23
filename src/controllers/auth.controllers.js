import otpModel from "../models/otp.models.js";
import userModel from "../models/user.models.js";
import { sendEmail } from "../services/email.service.js";
import { genreateOtp, getOtpHtml } from "../utils/utils.js";
import crypto from 'crypto';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import config from "../config/config.js";
import sessionModel from "../models/session.models.js";




export async function register(req,res){
    try{
        const {username, email , password} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({message:"All filed are required"})
        }
        const isAllReadyExits = await userModel.findOne({$or:
            [{email},{username}]
        })
        if(isAllReadyExits){
            return res.status(409).json({message:"User already exists"})
        }
        const user = await userModel.create({
            username,
            email,
            password
        })
        const otp = genreateOtp();
        const html = getOtpHtml(otp);
        sendEmail(email , "Your Verifection" , `Your otp is ${otp}`,html)

        const otpHash = crypto.createHash("sha256").update(otp).digest('hex')
        await otpModel.create({
            user:user._id,
            email,
            otpHash            
        })

        return res.status(201).json({message:"User register successfully" , user})
    }
    catch(error){
        console.log(error)
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function verifyEmail(req,res){
    try{
        const {email, otp} = req.body;
        if(!email || !otp) {
            return res.status(400).json({message:"all filed are required"})
        }
        const otpHash = crypto.createHash('sha256').update(otp).digest('hex')        
        const otpDoc = await otpModel.findOne({email, otpHash })
        if(!otpDoc){
            return res.status(400).json({message:"Otp not find"})
        }        
        const user = await userModel.findById(otpDoc.user)        
        user.verified = true
        await user.save();
        return res.status(201).json({message:"User register successfully"})
    }
    catch(error){
        console.log(error)
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function login(req,res){
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"All filed are required"})
        }
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:"email not exits"})
        }
        if(!user.verified){
            return res.status(400).json({message:"user not verifed"})
        }
        const isPassword = await bcrypt.compare(password , user.password)
        if(!isPassword){
            return res.status(400).json({message:"Password not macth"})
        }
        const refreshToken = jwt.sign(
            {id:user._id},
            config.JWT_SECRET,
            {expiresIn:'15m'}            
        )
        const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
        const session = await sessionModel.create({
            user:user._id,
            ip:req.ip,
            refreshTokenHash,
            userAgent: req.headers['user-agent'],
        })

        res.cookie('refreshToken' , refreshToken ,{
            httpOnly:true,
            sameSite:true,
            secure:true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

            const accessToken = jwt.sign(
            {id:user._id},
            config.JWT_SECRET,
            {expiresIn:'15m'}            
        )
        return res.status(201).json({message:"User register successfully" ,accessToken })
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function getMe(req,res){
    try{
        const token  =  req.headers.authorization?.split(' ')[1]
        if(!token){
            return res.status(400).json({message:"token not found"})
        }
        const decode = jwt.verify(token , config.JWT_SECRET);
        const user = await userModel.findById(decode.id);
        return res.status(201).json({message:"User get successfully" , user})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function refreshToken(req,res){
    
    try{

        const refreshToken  = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(400).json({message:"refresh token not found"})
        }
        const decode = jwt.verify(refreshToken , config.JWT_SECRET)
        const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
        const session = await sessionModel.findOne({
            refreshTokenHash,
            revoked: false 
        })
        if(!session){
            return res.status(400).josn({message:"Invalise refresh token"})
        }


        const accessToken = jwt.sign(
            {id:decode.id},
            config.JWT_SECRET,
            {expiresIn: '15m'}
        )

        const newrefreshToken = jwt.sign(
            {id:decode.id},
            config.JWT_SECRET,
            {expiresIn: '15m'} 
        )
        const newrefreshTokenHash = crypto.createHash('sha256').update(newrefreshToken).digest('hex')
        session.refreshTokenHash = newrefreshTokenHash;
        await session.save();

        res.cookie('refreshToken' , newrefreshToken ,{
            httpOnly:true,
            sameSite:true,
            secure:true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({message:"User register successfully" , accessToken})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function logout(req,res){
    try{

        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(400).json({message:"refresh token not found"})
        }
        const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
        const sesson = await sessionModel.findOne({refreshTokenHash , revoked:false})
        sesson.revoked = true;
        await sesson.save();   
        res.clearCookie('refresToken')     
        return res.status(201).json({message:"User logout successfully"})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}
export async function logoutAll(req,res){
    try{
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(400).json({message:"refresh token not found"})
        }
        const decode = jwt.verify(refreshToken , config.JWT_SECRET)
        console.log(decode)

        await sessionModel.updateMany({
            user:decode.id,
            revoked:false
        }, { revoked:true})

        res.clearCookie('refresToken')
        return res.status(201).json({message:"User register successfully"})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}