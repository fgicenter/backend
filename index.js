const express = require('express')
const app = express()
const PORT = 3000
const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()
const jwt = require('jsonwebtoken')
const multer = require('multer')
 const cors = require('cors')
const productsPath = require('./router/ProductRouter')
const usersPath = require('./router/UserRouter')
app.use(express.json())
app.use(cors())
app.use('/',productsPath)
app.use('/',usersPath)
///// Database Server Connect////1//
mongoose
    .connect(process.env.MONGO_URI)
    .then(()=> console.log("Database Server is Running"))
    .catch((error) => console.log("Database Server Connect Failed"))

///////Image Storage ///////
const storage = multer.diskStorage({
    destination: './images',
    filename: (res,file,cb)=> {
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})
const upload = multer({storage:storage})

////////////// api upload images /////////
app.use('/images',express.static('./images')) // view images
app.post('/upload',upload.single('product'),(req,res)=> {
  res.json({
    success:1,
    image_url:`http://localhost:${PORT}/images/${req.file.filename}`
  })
})
/////// run server /////////////////
app.listen(PORT,()=> {
    console.log("Server is Running........")
})