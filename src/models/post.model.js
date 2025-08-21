const mongoose = require("mongoose");

const postschema = new mongoose.Schema({
    url:String ,
    caption : String
})
const postmodel = mongoose.model("post",postschema)
module.exports = postmodel