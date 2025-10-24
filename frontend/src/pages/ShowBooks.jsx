import React, { useState } from 'react'
import BackButton from '../components/BackButton';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useParams } from 'react-router-dom';
export default function ShowBooks() {
  const [book,setBook]=useState()
  const [loading,setLoading]=useState(false)
  const { id }=useParams();
   useEffect(()=>{
        setLoading(true)
        axios
        .get(`http://localhost:5001/api/books/${id}`)
        .then((res)=>{
            setBooks(res.data);
            setLoading(false);
        }).catch((error)=>{
            console.log(error);
            setLoading(false)
        })    
    },[])

  return (
   <>
   <BackButton/>
   <h1 className='text-3xl my-4'></h1>
   {loading ?(
     <Spinner/>
   ) :(
    <div className='flex flex-col border-2 border-sky-700 rounded-xl w-fit p-4'>
      <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Id</span>
        <span>{book._id}</span>
      </div>
       <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Title</span>
        <span>{book.title}</span>
      </div>
       <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Author</span>
        <span>{book.author}</span>
      </div>
      <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Author</span>
        <span>{book.publishYear}</span>
      </div>
      <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Create Time</span>
        <span>{new Date(book.createdAt).toString()}</span>
      </div>
      <div className='my-4'>
        <span className='text-xl mr-4 text-gray-500'>Last Update Time</span>
        <span>{new Date(book.updatedAt).toString()}</span>
      </div>


    </div>

   )}
   </>
  )
}
