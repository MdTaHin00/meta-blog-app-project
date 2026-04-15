import React, { useContext, useState } from 'react'
import logo from '../../public/logo.png'
import { NavLink } from 'react-router'
import Search from './Search'
import { FaMoon, FaSun } from 'react-icons/fa';
import { IoMdClose } from "react-icons/io";
import { HiMiniBars3 } from "react-icons/hi2";
import { ThemeContext } from '../context/ThemeContext';
function Navbar() {

    const toggleDark = () => {
        setDarkMode(!darkMode)
    }
    const{darkMode,setDarkMode} = useContext(ThemeContext)

    const [isMenu, setIsMenu] = useState(false)
    const toggleMenu = () => {
        setIsMenu(!isMenu)
    }
    return (
        <nav className='bg-white shadow-md'>
            {/* desktop menu and mobile button */}
            <div className='container max-w-7xl mx-auto px-4 py-3 flex justify-between items-center gap-4'>
                {/* logo */}
                <div>
                    <a href="">
                        <img src={logo} alt="" />
                    </a>
                </div>
                {/* menu item */}
                <ul className='md:flex hidden gap-8 text-gray-700 font-medium'>
                    <li>
                        <NavLink to="/" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/blogs" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Blogs</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Contact</NavLink>
                    </li>
                </ul>
                {/* search and switcher  */}
                <div className='md:flex hidden items-center space-x-4'>
                    {/* search */}
                    <div>
                        <Search />
                    </div>
                    {/* color switcher */}
                    <div className={`w-14 h-7 flex items-center bg-[#E8E8EA] rounded-full p-1 cursor-pointer transition-colors ${darkMode ? "justify-end" : "justify-start"} duration-500 `}>
                        <button onClick={toggleDark} className='w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center transition-transform duration-500'>
                            {
                                darkMode ? <FaMoon className='text-gray-500' /> : <FaSun className='text-yellow-500' />
                            }
                        </button>
                    </div>
                </div>
            </div>


            {/* mobile menu */}
            <div className='md:hidden '>
                <button className='absolute top-4 right-10' onClick={toggleMenu}>
                    {
                        isMenu ? <IoMdClose className=' size-8 text-gray-600' /> : <HiMiniBars3 className='size-8 text-gray-600' />
                    }
                </button>
            </div>

            {/* is menu open */}
            {
                isMenu && (
                    <div className='md:hidden bg-white shadow-md'>
                        <ul className='flex flex-col space-y-4 items-center font-medium py-5'>
                            <li onClick={toggleMenu}>
                                <NavLink to="/" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Home</NavLink>
                            </li>
                            <li onClick={toggleMenu}>
                                <NavLink to="/blogs" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Blogs</NavLink>
                            </li>
                            <li onClick={toggleMenu}>
                                <NavLink to="/about" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>About</NavLink>
                            </li>
                            <li onClick={toggleMenu}>
                                <NavLink to="/contact" className={({ isActive }) => isActive ? "text-secondary" : "hover:text-secondary"}>Contact</NavLink>
                            </li>
                            <Search/>
                        </ul>
                    </div>
                )
            }
        </nav>
    )
}

export default Navbar
