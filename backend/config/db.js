const mongoose= require('mongoose');

const connectDB = async ()=>{
    try{
       await mongoose.connect(process.env.MONGO_URI);
       console.log("mongodb connected successfully"); 
    }catch(err){
        console.error("MongoDB failed to connect ", err);
        process.exit(1);
    }
} 

module.exports = connectDB;