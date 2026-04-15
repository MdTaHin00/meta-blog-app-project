import React from 'react'
import { Link } from 'react-router'
import bannerImg from '../../assets/blogs/blog-0.png'
import authorImg from '../../assets/author.png'
import Animation from '../../animation/Animation'
function Hero() {
    return (
        <Animation>
            <div className='my-16'>
                <div className='text-center mb-8'>
                    <h1 className='text-4xl font-semibold mb-4'>Meta Blogs</h1>
                    <ul className='md:flex flex-wrap items-center justify-center gap-4 space-y-4 md:space-y-0'>
                        <li>
                            <Link to="/" className='bg-secondary/10 px-3 py-1 rounded-full hover:text-secondary hover:underline underline-offset-4 duration-500'>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/add-blog" className='bg-secondary/10 px-3 py-1 rounded-full hover:text-secondary hover:underline underline-offset-4 duration-500'>
                                Add New Blog
                            </Link>
                        </li>

                        <li>
                            <Link to="/manage-blog" className='bg-secondary/10 px-3 py-1 rounded-full hover:text-secondary hover:underline underline-offset-4 duration-500'>
                                Manage Blog
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* banner image */}
                <div className='text-white '>
                    <div className='md:min-h[450px] h-80 w-full bg-center bg-cover bg-no-repeat rounded-md ' style={{ backgroundImage: `url(${bannerImg})` }}>
                        <div className='flex flex-col justify-end p-5 h-full ps-10'>
                            <span className='bg-secondary  max-w-32 text-center px-4 py-1 rounded-md mb-3'>Technology</span>
                            <h2 className='sm:text-3xl text-2xl font-medium md:w-1/2 mb-5'>The Impact of technology on the Workplace: How Technology is Changing</h2>
                            <div className='flex flex-wrap items-center gap-4'>
                                <img src={authorImg} alt="" />
                                <div className='space-x-4'>
                                    <span className='font-bold'>Tracey Wilson</span>
                                    <span className='font-bold'>Jun 19, 2025</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Animation>
    )
}

export default Hero
