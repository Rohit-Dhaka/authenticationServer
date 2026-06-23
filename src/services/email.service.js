import nodemailer from 'nodemailer';
import config from '../config/config.js';


const transport = nodemailer.createTransport({
    service:"gmail",
    auth:{
        type:"OAUTH2",
        user: config.GOOGLE_USER,
        refreshToken: config.GOOGLE_REFRESH_TOKEN,
        clientId: config.GOOGLE_CLIENT_ID,
        clientSecret: config.GOOGLE_CLIENT_SECRET,        
    }
})

transport.verify((error, sucess) =>{
    if(error){
        throw new Error("Email server throw the error");        
    }
    else{
        console.log("Email server ready")
    }
})


export const sendEmail  = async (to,text,subject,html) =>{
    try{
        const info = await transport.sendMail({
            from:`"Your name" <${config.GOOGLE_USER}>`,
            to,
            text,
            subject,
            html
        })

    }
    catch(error){
        console.log("Email server trhow the error")
    }
}