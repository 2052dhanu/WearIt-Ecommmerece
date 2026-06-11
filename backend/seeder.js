const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");
const products = require("./data/products");
const Cart = require("./models/Cart");

dotenv.config();

//connect to mongoose 
mongoose.connect(process.env.MONGO_URI);

//Function to seed data 
const seedData = async (req , res)=>{
    try {
        //clear existign data
        await Product.deleteMany();
        await User.deleteMany();
        await Cart.deleteMany();

        // create a default admin user 
        const createdUser = await User.create({
            name:"Admin User",
            email: "admin@example.com",
            password:"123456",
            role: "admin",
        })

        // assign a default user ID for each product 
        const userID = createdUser._id; 

        const sampleProducts= products.map((product)=>{
            return {...product , user:  userID};
        });

        //Insert the Product into database

        await Product.insertMany(sampleProducts);

        console.log("Product data seeded successfully!");
        process.exit();

    } catch (error) {
        console.error("Error seeding the data : " , error);
        process.exit(1);
    }
}

seedData();