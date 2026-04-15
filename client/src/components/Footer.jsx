import { Link } from 'react-router'
import Animation from '../animation/Animation'

function Footer() {


    return (
        <Animation>
            <footer className='bg-accent text-primary pt-8 pb-20'>
                <div className='container max-w-7xl mx-auto px-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ps-5'>
                        {/* about section */}
                        <div className='text-center mb-5 sm:text-start sm:mb-0'>
                            <h2 className='text-lg font-semibold mb-4'>About Us</h2>
                            <p className='text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
                            <div className='mt-5'>
                                <p className='text-base'><strong>Email:</strong>info@meta.net</p>
                                <p className='text-base'><strong>Phone:</strong>88+012345678</p>
                            </div>
                        </div>
                        {/* quick link */}
                        <div className='text-center sm:text-start mb-7 sm:mb-0'>
                            <h2 className='text-lg font-semibold mb-4'>Quick Link</h2>
                            <ul className='space-y-3'>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/">Home</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/about">About</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/blogs">Blogs</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/author">Author</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/contact">Contact</Link></li>
                            </ul>
                        </div>
                        {/* category */}
                        <div className='text-center sm:text-start'>
                            <h2 className='text-lg font-semibold mb-4'>Category</h2>
                            <ul className='space-y-3'>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/">Lifestyle</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/about">Technology</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/blogs">Travel</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/author">Business</Link></li>
                                <li><Link className='bg-secondary/10 text-secondary px-2 py-1 rounded-md hover:transition-colors' to="/contact">Economy</Link></li>
                            </ul>
                        </div>

                        {/* new letter */}
                        <div className='bg-white hidden sm:block rounded-lg'>
                            <div className='px-8 py-4 text-center'>
                                <h2 className='text-lg font-semibold mb-4'>Weekly Newsletter</h2>
                                <p className='text-gray-500 text-sm mb-2'>Get blog Author articles and offers via email</p>
                                <form>
                                    <input type="email" name="" id="" placeholder='Your Email'
                                        className='bg-gray-100 text-secondary rounded-lg py-2 px-4 w-full focus:outline-none' />
                                    <button type="submit" className='bg-secondary text-white rounded-md px-2 py-1 mt-2 '>Subscribe</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </Animation>

    )
}

export default Footer
