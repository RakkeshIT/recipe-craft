import React from 'react'
import { useTheme } from '../context/useTheme'
import { Save, Sun, Moon } from 'lucide-react'

const Header = () => {
    const { dark, setDark } = useTheme()

    console.log("Context Change: ", dark)

    return (
        <header className={`flex flex-col md:flex-row justify-between items-center p-3 border-b border-orange-500 
            ${dark ? "bg-black text-white" : "bg-white text-black"}`}>

            {/* Logo Side */}
            <div className='text-center md:text-left mb-4 md:mb-0'>
                <h1 className='text-xl md:text-2xl font-semibold'>
                    <span className='text-orange-500'>Recipe</span> Craft
                </h1>
                <p className='text-sm md:text-base'>Discover & Save Recipes</p>
            </div>

            {/* Right Side */}
            <div className='flex gap-8 pr-7'>
                {/* Save Button */}
                {/* <button 
                   >
                    <Save size={18} />
                </button> */}

                {/* Dark/Light Toggle */}
                <button
                    onClick={() => setDark(prev => !prev)}
                >
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
            </div>
        </header>
    )
}

export default Header