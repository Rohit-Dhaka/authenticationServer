import dotenv from 'dotenv'
dotenv.config()



if(!process.env.PORT){
    throw new Error("PORT not defined in evnvermen ");    
}
if(!process.env.MONGO_URL){
    throw new Error("MONGO_URL not defined in evnvermen ");    
}


const config = {
    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URL
}

export default config