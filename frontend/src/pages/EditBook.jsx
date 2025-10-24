import React, { useState ,useEffect} from 'react'
import BackButton from '../components/BackButton';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditBook() {
  const [title, setTitle]=useState()
  const [author, setAuthor]=useState('');
  const [publishYear,setPublishYear]=useState('');
  const [loading, setLoading]=useState('');
  const navigate=useNavigate();
  const {id} =useParams();
  useEffect(()=>{
        setLoading(true)
        axios
        .get(`http://localhost:5001/api/books/${id}`)
        .then((res)=>{
            setAuthor(res.data.author);
            setPublishYear(res.data.publishYear);
            setTitle(res.data.title)
            setLoading(false)
        }).catch((error)=>{
            console.log(error);
            alert('An error occured')
            setLoading(false)
        })    
    },[])
  const handleEditBook=()=>{
    const data={
      title,
      author,
      publishYear
    };
    setLoading(true);
    axios
    .put(`http://localhost:5001/api/books/${id}`,data)
    .then((res)=>{
            // setBooks(res.data);
            navigate('/');
            setLoading(false);
        }).catch((error)=>{
            setLoading(false)
            alert('An error happened.Please check console')
            console.log(error)
        });
    
  }
    return (
    <>
    <BackButton/>
    <h1>Edit Book</h1>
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

      <button className='p-2 bg-sky-300 m-8' onClick={handleEditBook}>
         Save
      </button>


    </div>
    </>
  )
}

