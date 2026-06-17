const express = require('express');
const cors= require('cors');
const dotenv= require('dotenv');
const connectDB= require("./config/db");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const orderRoutes= require("./routes/orderRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const subscriberRoute = require("./routes/subscriberRoute");
const adminRoutes= require("./routes/adminRoutes");
const productAdminRoutes= require("./routes/productAdminRoutes");
const adminOrderRoutes = require("./routes/adminOrderRoutes");
dotenv.config();   // to load environmental variables need to call config

const app = express();

app.use(express.json());
app.use(cors());


console.log(process.env.PORT);
const PORT= process.env.PORT || 9000;


//Connect to mongodb 
connectDB();


app.get("/" , (req , res)=>{
    res.send("Welcome")
})

//API routes
app.use("/api/users" , userRoutes);
app.use("/api/products" , productRoutes);
app.use("/api/cart" , cartRoutes);
app.use("/api/checkout" , checkoutRoutes);
app.use("/api/orders" , orderRoutes);
app.use("/api/upload" , uploadRoutes);
app.use("/api" , subscriberRoute);

//Admin
app.use("/api/admin/users" , adminRoutes);
app.use("/api/admin/products" , productAdminRoutes);
app.use("/api/admin/orders" , adminOrderRoutes);

app.listen(PORT , ()=>{
    console.log(`server is running on http://localhost:${PORT}`);
})

