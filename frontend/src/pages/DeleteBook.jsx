import React from 'react'
import  { useState ,useEffect} from 'react'
import BackButton from '../components/BackButton';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useNavigate, useParams } from 'react-router-dom';


export default function DeleteBook() {
    const [loading, setLoading]=useState('');
    const navigate=useNavigate();
    const {id} =useParams();
    const handleDeleteBook=()=>{
      setLoading(true);
      axios.delete(`http://localhost:5001/api/books/${id}`)
      .then((res)=>{
            alert('Book deleted suucessfully')
            setLoading(false)
            navigate('/');
        }).catch((error)=>{
            console.log(error);
            alert('An error occured')
            setLoading(false)
        })  
    }
  return (
   <>
   <div className='p-4'>
    <BackButton/>
    <h1>Delete Book</h1>
     {loading ? <Spinner/>:" "}
     <div className='flex flex-col items-center border-2 border-sky-400 rounded-xl w-[600px] p-8 mx-auto'>
      <h3>Are you sure you want to delete this book?</h3>
      <button className='p-4 bg-red-400 text-white m-8 w-full'
      onClick={handleDeleteBook}
      >Yes, delete it</button>

     </div>

   </div>
   </>
  )
}
