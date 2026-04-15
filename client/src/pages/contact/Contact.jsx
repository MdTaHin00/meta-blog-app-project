import React, { useContext } from 'react'
import contactImg from '../../assets/contact-animation.gif'
import { ThemeContext } from '../../context/ThemeContext'
import Animation from '../../animation/Animation'

function Contact() {
    const { darkMode } = useContext(ThemeContext)
    return (
        <Animation>
            <div className='pt-20 mb-20'>
                <div className='container max-w-7xl mx-auto px-8'>
                    <h2 className='text-3xl font-semibold text-center mb-12'>
                        Get In Touch
                    </h2>
                    <div className='md:flex flex-wrap justify-between items-center gap-2'>
                        {/* image and text */}
                        <div className='text-center md:text-start'>
                            <img src={contactImg} alt="" className='inline-block' />
                            <h3 className='text-secondary font-medium'>Contact Information</h3>
                            <p className={` ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Feel free to reach out to us through the form or the contact information below:</p>
                            <div>
                                <h4><strong>EMAIL</strong> : info@gmail.com</h4>
                                <h4><strong>PHONE</strong> : +123456789</h4>
                                <h4><strong>ADDRESS</strong> : 8300 Street Name,Bhola City,<strong>BANGLADESH</strong></h4>
                            </div>
                        </div>
                        {/* from */}
                        <div className='shadow-lg border border-secondary/10 p-10 rounded-md '>
                            <form>
                                <div className='mb-2'>
                                    <label className='text-xl block' htmlFor="">Name</label>
                                    <input type="text" placeholder='Your Name'
                                        className='text-secondary w-full focus:outline-none bg-secondary/10 rounded-md px-2 py-1' />
                                </div>
                                <div className='mb-2'>
                                    <label className='text-xl block' htmlFor="">Email</label>
                                    <input type="email" placeholder='Your Email'
                                        className='text-secondary w-full focus:outline-none bg-secondary/10 rounded-md px-2 py-1' />
                                </div>
                                <div className='mb-2'>
                                    <label className='text-xl block' htmlFor="">Phone Number</label>
                                    <input type="text" placeholder='Your Number'
                                        className='text-secondary w-full focus:outline-none bg-secondary/10 rounded-md px-2 py-1' />
                                </div>
                                <div className='mb-2'>
                                    <label className='text-xl block' htmlFor="">Message</label>
                                    <input type="text" placeholder='Enter MEssage'
                                        className='text-secondary w-full focus:outline-none bg-secondary/10 rounded-md px-2 py-1' />
                                </div>
                                <button type="submit" className='w-full text-white py-1 bg-secondary rounded-lg'>Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Animation>
    )
}

export default Contact
