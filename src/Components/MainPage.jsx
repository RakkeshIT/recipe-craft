import React from 'react'
import { useTheme } from '../context/useTheme'

const MainPage = () => {
 const {dark} = useTheme()

  return (
    <div className={`h-screen w-screen text-center ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
        <h1 className='text-2xl py-12'>Main Page</h1>
    </div>
  )
}

export default MainPage