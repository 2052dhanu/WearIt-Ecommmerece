const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

require("dotenv").config();
const router = express.Router();

//cloudinary configuration

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET,
});

// Multer setup using memory storage 
const storage = multer.memoryStorage();
const upload = multer({storage});

router.post("/" , upload.single("image") , async(req , res)=>{
    try {
        if(!req.file){
            return res.status(400).json({message : "No file uploaded"});
        }

        //Function to handle the stream upload to cloudinary 
        const streamUpload = (fileBuffer)=>{

            // Upload image to Cloudinary
            return new Promise ((resolve , reject )=>{
                const stream = cloudinary.uploader.upload_stream((error , result)=>{

                    // If upload is successful, return uploaded image details
                    if(result){
                        resolve(result);   // resolve() => Work completed successfully, here is the result.
                    }

                    // If upload fails, return the error
                    else{
                        reject(error);     // reject() => Something went wrong, here is the error
                    }
                });

                //Use Streamifier to convert file buffer to a stream 
                streamifier.createReadStream(fileBuffer).pipe(stream);

                // filebuffer => The actual file data stored in RAM (memory) , 
                // image.jpg -> converted into binary data ->  stored in fileBuffer

                // stream => Sending data little by little instead of all at once
                // Large image/video -> send chunk by chunk -> Cloudinary receives continuously
            })
        };

        // call streamUpload function to upload the file
        const result = await streamUpload(req.file.buffer);

        // Respond with uploaded image url
        res.json({imageUrl: result.secure_url});

    } catch (error) {
        console.error(error);
        res.status(500).json({message : "Server Error"});
    }
})

module.exports= router;