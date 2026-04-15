import React from 'react'
import { Link } from 'react-router'
import Animation from '../../animation/Animation'

function BlogCart({blog,index}) {
  return (
    <Animation>
       <div key={index} className=' rounded-lg p-4 bg-white shadow-md'>
            <Link to={`/blogs/${blog?._id}`}>
            <img src={blog.image} alt="" 
            className='w-full h-48 object-cover mb-4 hover:scale-105 transition-all duration-200 cursor-pointer rounded-md' />
            </Link>
            <div>
                <p className='bg-secondary/5 inline-block text-sm text-secondary px-3 py-1 rounded-md mb-3'>
                Technology
                </p>
                <Link to={`/blogs/${blog?._id}`}>
                  <h3 className='text-xl font-medium text-gray-800 hover:text-secondary mb-2'>
                    {blog.title}
                  </h3>
                </Link>
                <p className='text-gray-500'>{blog.description.substring(0,150)}</p>
                <div className='flex items-center gap-5 mt-4'>
                    <img src={blog.author.image} className='mt-3'/>
                   <div>
                    <p className='text-sm text-gray-600'>{blog.author.name}</p>
                    <p className='text-sm text-gray-600'>{blog.date}</p>
                   </div>
                </div>
            </div>
    </div>

    </Animation>
  )
}

export default BlogCart
