import mongoose from 'mongoose'

const connectDB = async () =>{
   try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("mongoose connection ", message )
    
   } catch (error) {
    console.log(error, "mongoose not connection")
   }

} 
export default connectDB();
