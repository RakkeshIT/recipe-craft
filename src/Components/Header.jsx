import React from 'react'
import { useTheme } from '../context/useTheme'

const Header = () => {
    const { dark, setDark } = useTheme()

    console.log("Context Change: ", dark)

    return (
        <div className={`flex justify-between p-6 border-b-1 border-orange-500 ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
            {/* Logo Side */}
            <div>
                <h1 className='text-lg font-semibold'> <span className='text-orange-500'>Recipe</span> Craft</h1>
                <p>Discover & Save Recipes</p>
            </div>


            {/* Right Side */}
            <div className='flex gap-5'>
                <button>Save</button>
                <button className='cursor-pointer' onClick={() => setDark((previouseValue) => !previouseValue)}>
                    {dark ? "Light" : "Dark"}
                </button>
            </div>
        </div>
    )
}

export default Header