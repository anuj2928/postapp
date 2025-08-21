const express = require("express")
const multer = require("multer");
const uploadfile = require("../services/storage.services");
const postmodel = require("../models/post.model")

const upload =  multer({storage:multer.memoryStorage()})

const router = express.Router();
router.get("/upload",(req,res)=>{
    res.send("hiiii")
})
router.post("/upload",upload.single("mama"),async(req,res)=>{
    const caption = req.body.caption;
    const file = req.file;

    const result = await uploadfile(file.buffer,"testfile")
     const newpost =  await postmodel.create({
        url :result.url,
        caption : caption
      })
    res.send(newpost)
    
    
})
module.exports = router

