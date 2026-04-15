import React, { useEffect, useState } from 'react'

import authorImg from "../../assets/authors/author-1.png"
import blogImg from "../../assets/blogs/blog-1.png"
import { useParams } from "react-router";
import axios from 'axios'

const BlogDetails = () => {

    const{id} = useParams()

    const [blogs,setBlogs] = useState(null)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const blogFetch = async()=>{
           try {
             const response = await axios.get(`http://localhost:4000/${id}`)
             setBlogs(response.data.blogs);
             setLoading(false)
             
           } catch (error) {
             console.log(error);
           }
        }
        blogFetch()
    },[])
    
    if(loading){
        return <div><span className="loading loading-spinner loading-xl"></span></div>
    }

  return (
    <div className='container max-w-7xl mx-auto px-4 py-16'>
        <div>
            <h2 className='text-3xl font-bold mb-4'>{blogs?.title}</h2>
            <div className='flex items-center mb-4'>
                <img src={blogs?.author?.image} alt=""  className='w-20 h-20 rounded-full mr-3'/>
                <div>
                    <p className='text-lg font-medium'>{blogs?.author?.name}</p>
                    <p className='text-gray-500'>{blogs?.date}</p>
                </div>
                
            </div>
            <img src={blogs?.image} alt="" className='w-1\2 md:h-[380px] rounded-md object-cover mb-4 object-object-fit-cover '  />
            <div className='space-y-4'>
                <p>{blogs?.description}</p>
            </div>
        </div>
    </div>
  )
}

export default BlogDetails