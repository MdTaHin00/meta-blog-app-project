import { createContext, useState } from "react";

//? SearchContext -> use context korta hoy
export const SearchContext = createContext()

//? SearchProvider reap korta hoy 
export const SearchProvider = ({ children }) => {
    const [searchTerm, setSearchTerm] = useState("")

    const value ={
        searchTerm,setSearchTerm
    }

    return (
        <SearchContext.Provider value={value}>
            {children}
        </SearchContext.Provider>
    )
}

