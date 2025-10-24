import express from 'express';
import { Book } from '../models/bookModel.js';

const router= express.Router();


router.get('/',(req,res)=>{
    // console.log(req)
    res.status(200).send("Welcome to book store")
})


// route for save a new book
router.post('/books',async(req,res)=>{
    try{
        if(
            !req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ){ 
            return res.status(400).send({message:"Send all required fields"})
        }
        const newBook={
            title:req.body.title,
            author:req.body.author,
            publishYear:req.body.publishYear
        }
        const book=await Book.create(newBook)
        return res.status(200).send(book)
        

    }
    catch(error){
        console.log(error)
        res.status(500).send({message: error.message})
    }

})



// route for get all books from database
router.get('/books',async(req,res)=>{
    try{
        const books=await Book.find({})
        res.status(200).json(books)


    }catch(error){
        res.status(500).send({message: error.message})
    }
})



// route for get a books from database by id
router.get('/books/:id',async(req,res)=>{
    try{
        const {id}=req.params;
        const books=await Book.findById(id)
        res.status(201).json(book)


    }catch(error){
        res.status(500).send({message: error.message})
    }
})



// route for update a book
router.put('/books/:id',async(req,res)=>{
    try{
         if(
            !req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ){ 
            return res.status(400).send({message:"Send all required fields"})
        }
        const {id}=req.params;
        const result= await Book.findByIdAndUpdate(id,req.body);
        // return res.status(201).send(result)
        if(!result){
            return res.status(400).json("Book not found") 
        }
        return res.status(201).send("Book updated successfully")

    


    }catch(error){
        res.status(404).send({message:error.message})
    }

})



// for delete a book
router.delete('/books/:id',async(req,res)=>{
     try{
         
        const {id}=req.params;
        const del=await Book.findByIdAndDelete(id,req.body);
        // return res.status(201).send(result)
         if(!del){
            return res.status(400).json("Book not found") 
        }
        return res.status(201).send("Book deleted successfully")

    }catch(error){
        res.status(404).send({message:error.message})
    }    

})

export default router;