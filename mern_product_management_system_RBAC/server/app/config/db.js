const mongoose=require('mongoose')

const databseConnection=async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('databse connected successfully')
    } catch (error) {
        console.log('connection faild',(error.message))
        process.exit(1)
    }
    
}

module.exports=databseConnection