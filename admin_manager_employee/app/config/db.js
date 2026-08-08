require('dotenv').config()
const mongoose=require('mongoose')

const dbCon=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database has been connected sucecessfully")
    } catch (error) {
        console.log(error.message)
    }
}

module.exports=dbCon