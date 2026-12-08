const express = require('express')
const router = express.Router()
const { Product } = require('../model/ProductModel')
const multer = require('multer')

///////Image Storage ///////
    // imgname = "" ;
    // const storage = multer.diskStorage({
    //     destination: './images',
    //     filename: (res,file,cb)=> {
    //         let f1 = `${Date.now()}${file.originalname}`
    //          cb(null,f1) 
    //         imgname = f1           
    //     }
    // })   
    // const upload = multer({storage:storage})
////////////////////get all//////////////////////////////
router.get('/allproducts',async (req,res)=> {  
    try {
        const allproducts = await Product.find()
         res.json(allproducts)
    } catch (error) {
        res.json({message: "something went wrong"})
    }
})
////////////////////get all//////////////////////////////
router.get('/allproductsnewcollection',async (req,res)=> {  
    try {
        const allproducts = await Product.find().sort({createdAt:-1}).limit(8)
         res.json(allproducts)
    } catch (error) {
        res.json({message: "something went wrong"})
    }
})
////////////////////////////////////////////////////
router.post('/addproduct',async (req,res)=> {    
      const product = new Product({
        name: req.body.name,
        category: req.body.category,
        image: req.body.image,
        new_price: req.body.new_price,
        old_price: req.body.old_price
    })  
    const result = await product.save();   
    res.json(result)
})
////////// delete //////////////
router.post('/removeproduct',async(req,res)=> {
    await Product.findByIdAndDelete(req.body.id)
    res.json("deleted done") 
})
//////// update ///////////
// router.put('/update-book/:id',async(req,res)=> {    

//     const {error} = validateUpdateBook(req.body)
//     if(error)
//     {
//         return res.json({mess: error.details[0].message})
//     }
//     const upBook = await Book.findByIdAndUpdate(req.params.id,{
//         $set: {
//         title: req.body.title,
//         author: req.body.author,
//         description: req.body.description,
//         price: req.body.price 
//         }
//     },{new: true})
//     res.json(upBook);
 
// })

/////////////// add new product ////ok////////
// router.post('/add-new-product',upload.single('img'),async (req,res)=> {    
//       const product = new Product({
//         name: req.body.name,
//         category: req.body.category,
//         image: imgname,
//         new_price: req.body.new_price,
//         old_price: req.body.old_price
//     })  
//     const result = await product.save();   
//     imgname = ""; 
//     res.json(result)
// })
module.exports = router