const mongoose=require('mongoose')

const dataBaseConnecton=async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URl)
        console.log('databse connected successfully')
    } catch (error) {
        console.log('error from databse.js',(error.message))
        process.exit(1)
    }
} 
module.exports=dataBaseConnecton