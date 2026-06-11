const { ObjectId, Timestamp } = require("mongodb");
const mongoose = require("mongoose");
const bcrypt= require('bcryptjs');

const userSchema = new mongoose.Schema(
    {
    // _id: {
    //     type: ObjectId,
    // },
    name: {
        type: String,
        required:true,
        trim :true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        match: [/.+\@.+\..+/, "Please enter a valid email address"],
    },
    password: {
        type: String,
        required:true,
        minLength : 6,
    },
    role: {
        type: String,
        enum : ["customer" , "admin"],
        default: "customer",
    },
    },
    {
        timestamps:true,
    }
);

// Password hash middleware
userSchema.pre("save" , async function(next){
    if(!this.isModified("password")) return next();
    
    // Generate a random salt(random extra string added to password before hashing) with 10 rounds for stronger password security
    const salt = await bcrypt.genSalt(10);

    // Convert plain password into a hashed (encrypted) password before saving to DB
    this.password= await bcrypt.hash(this.password , salt);

    // Continue to the next middleware/save operation
    next();
})


// match user entered password to hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

module.exports= mongoose.model("User" , userSchema);

