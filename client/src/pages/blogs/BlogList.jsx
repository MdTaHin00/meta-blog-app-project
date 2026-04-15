import React, { useContext, useEffect, useState } from 'react'
import BlogCart from './BlogCart'
import { SearchContext } from '../../context/SearchContext'

function BlogList() {


   const{searchTerm} = useContext(SearchContext)
   
    const[blogs,setBlogs] = useState([])
    const[showBlog,setShowBlog] = useState(8)

    useEffect(()=>{
        fetch('http://localhost:4000')
        .then((response)=>response.json())
        .then((data)=> setBlogs(data.blog)
        )
    },[])

    //! filter blogs based on title,description,author
const filterBlog = blogs.filter((blog) =>
  blog.title.includes(searchTerm) ||
  blog.description.includes(searchTerm) ||
  blog.author.name.includes(searchTerm)
)

   //! handel view more blog
   const handelMoreBlog= ()=>{
      setShowBlog((pre)=> pre + 3)
   }

  return (
    <div className='container mx-auto'>
       <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5'>
        {filterBlog.slice(0,showBlog).map((blog,index)=>(
            <BlogCart blog={blog} index={index}/>
        ))}
       </div>
       {
        showBlog < filterBlog.length && (
          <div className='flex items-center justify-center mt-10'>
            <button onClick={handelMoreBlog} className='bg-secondary text-white px-2 py-1 rounded-lg hover:bg-sky-600 '>
              Views More
            </button>
          </div>
        )
       }
    </div>
  )
}

export default BlogList
