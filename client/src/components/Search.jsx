import React, { useContext, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { SearchContext } from '../context/SearchContext';

function Search() {

  const {setSearchTerm} = useContext(SearchContext)
  const [inputValue,setInputValue] = useState('')
  
  const handelInputChange =(e)=>{
    setInputValue(e.target.value)
  }

  const handelSearch=()=>{
     setSearchTerm(inputValue)
  }

  
  return (
    <div className='relative'>
       <input type="text" placeholder='Search..'
       className="bg-[#F4F4F5] py-2 pl-4 focus:outline-none rounded-full"
       onChange={handelInputChange}/>
     <button >
        <FaSearch onClick={handelSearch} className='absolute right-4 top-3 hover:text-secondary'/>
     </button>
    </div>
  )
}

export default Search
