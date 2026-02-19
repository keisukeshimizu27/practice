import React from 'react'
import './LoginPage.css'
import { useState } from 'react';

import gpisicon from '../assets/icons/gpisicon.png'
import "tailwindcss"

function LoginPage(){
    const [showPassword, setShowPassword] = useState(false);
 return(
    <>
    <header className="bg-linear-to-r from-[#ff0200] to-[#ffb800] text-red-800 p-6 shadow flex items-center justify-between relative ">
                    <div className="flex justify-center items-center w-full">
                    <img src={gpisicon} width={300} alt="logo" />
                    </div>

                    
    </header>
    <main className="bg-gray-100 flex-1 flex items-start justify-start transition-all duration-300">
        <div className="bg-gray-400 rounded shadow p-2 w-full h-150 ">
            <div className="bg-gray-100/50 p-6 rounded shadow w-1/2 h-full">
            <h1 className="bg-linear-to-r from-[#ff0200] to-[#ffb800] text-white rounded text-2xl font-bold Oswald py-2 w-full text-center">MEMBER LOGIN</h1>
            <input type="username" placeholder="Username" class="border border-blue-800 rounded-xl px-3 py-2 mt-50 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500 mx-auto block"/>
            <div className="relative w-1/2 mx-auto mt-3"><input type={showPassword ? "text" : "password"} placeholder="Password" className="w-full border border-blue-800 rounded-xl px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">{showPassword ? "hide" : "unhide"}</button></div>  
            <button className="bg-blue-600 text-white rounded-xl px-4 py-2 mt-7 w-1/2 hover:bg-blue-700 transition font-bold Oswald text-lg mx-auto block ">Log in</button>
            </div>
        </div>
    </main>
    </>
)}

export default LoginPage