import React, { useState } from 'react'
import BackButton from '../components/BackButton';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function CreateBooks() {
  const [title, setTitle]=useState()
  const [author, setAuthor]=useState('');
  const [publishYear,setPublishYear]=useState('');
  const [loading, setLoading]=useState('');
  const navigate=useNavigate();
  const handleSaveBook=()=>{
    const data={
      title,
      author,
      publishYear
    };
    setLoading(true);
    axios
    .post('http://localhost:5001/api/books',data)
    .then((res)=>{
            navigate('/')
            setLoading(false);
            navigate('/');
        }).catch((error)=>{
            setLoading(false)
            alert('An error happened.Please check console')
            console.log(error)
        });
    
  }
    return (
    <>
    <BackButton/>
    <h1>Create Book</h1>
    {loading ?<Spinner/>:''}
    <div className='flex flex-col border-2 border-sky-500 rounded-2xl w-[600px] mx-auto p-4'>
      <div className='my-4'>
        <label className='text-xl mr-4 text-gray-600 '>Title</label>
        <input
         type="text"
         value={title}
         onChange={(e)=>setTitle(e.target.value)}
         className='border-2 border-gray-600 px-4 py-2 w-full'
        />
      </div>

      <div className='my-4'>
        <label className='text-xl mr-4 text-gray-600 '>Author</label>
        <input
         type="text"
         value={author}
         onChange={(e)=>setAuthor(e.target.value)}
         className='border-2 border-gray-600 px-4 py-2 w-full'
        />
      </div>

      <div className='my-4'>
        <label className='text-xl mr-4 text-gray-600 '>PublishYear</label>
        <input
         type="number"
         value={publishYear}
         onChange={(e)=>setPublishYear(e.target.value)}
         className='border-2 border-gray-600 px-4 py-2 w-full'
        />
      </div>

      <button className='p-2 bg-sky-300 m-8' onClick={handleSaveBook}>
         Save
      </button>


    </div>
    </>
  )
}
