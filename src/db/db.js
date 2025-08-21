const mongoose = require("mongoose");

const  connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb+srv://anujsharma:Anujnikki2928@cluster0.xtmvkpl.mongodb.net/postsapp")
        console.log("connected succefully");
        
    }catch{(err) => console.log(err);
    }
}
module.exports = connectDB