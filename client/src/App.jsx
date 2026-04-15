import { Outlet } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ThemeContext } from './context/ThemeContext'
import { useState } from 'react'
import { SearchProvider } from './context/SearchContext'

function App() {

  const [darkMode, setDarkMode] = useState(false)

  return (
    <>
      <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
        <SearchProvider>
          <Navbar />
          <main className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
            <Outlet />
          </main>
          <footer>
            <Footer />
          </footer>
        </SearchProvider>
      </ThemeContext.Provider>

    </>
  )
}

export default App
