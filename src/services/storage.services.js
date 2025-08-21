const Imagekit = require("imagekit");

 const imagekit = new Imagekit({
    publicKey:"public_STENB/PiTqPbYrmuQ9a4z+mCc00=",
    privateKey:"private_82BEqXTKcuRp6fmbW3IhgVv6XTk=",
    urlEndpoint:"https://ik.imagekit.io/anujsharma"
})

async function uploadfile  (filebuffer,filename)  {
  try{
    const result = await imagekit.upload({
        file:filebuffer,
        fileName : filename
    })
    console.log(result.url);
    
    return result
    
    

  }catch{(err)=>console.log(err);
  }
} 
module.exports = uploadfile
