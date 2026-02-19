import React from 'react'
import './Contact.css'
import { useState } from 'react';
import { Link } from "react-router-dom";
import gpisicon from '../assets/icons/gpisicon.png'

function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
            <header className="bg-linear-to-r from-[#ff0200] to-[#ffb800] text-red-800 p-6 shadow flex items-center justify-between relative ">
                    <div className="flex items-center gap-3">
                      <button className="text-2xl" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>☰</button>
                      <img src={gpisicon} width={169} alt="logo"></img>
                      <h1 className="PlayfairDisplay text-3xl md:text-5xl font-bold absolute left-1/2 -translate-x-1/2">Production Reports</h1>
                    </div>
                    <Link to="/" className="font-semibold hover:text-red-600">Home</Link>
            </header>
       
           <div className="flex bg-gray-100 Oswald min-h-screen">
               <aside className={`absolute h-full w-64 bg-white shadow-md transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "-translate-x-full"}`} onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
                 <nav className="p-4 space-y-2 h-full">
                   <h2 className="text-gray-500 uppercase text-sm font-semibold">
                     Dashboards
                   </h2>
       
                   <Link to="/ProductionReports" className="block px-3 py-2 rounded hover:bg-blue-100 text-gray-700 hover:text-red-700">
                     Production Reports
                   </Link>
                   <Link to="/About" className="block px-3 py-2 rounded hover:bg-blue-100 text-gray-700 hover:text-red-700">
                     Cashiering
                   </Link>
                   <Link to="/Contact" className="block px-3 py-2 rounded hover:bg-blue-100 text-gray-700 hover:text-red-700">
                     Analytics
                   </Link>
                 </nav>
               </aside>
           <div className="fixed inset-y-0 left-0 w-3 z-50" onMouseEnter={() => setIsOpen(true)}></div>
    
      
        <div id="overlay"
          class="fixed inset-0 bg-black bg-opacity-30 hidden z-30 md:hidden"></div>
    
        <main className={`flex-1 space-y-6 transition-all duration-300 p-6 ${isOpen ? "ml-64" : "ml-0"}`}>
    
          <div class="bg-white p-4 rounded shadow">
              <h2 class="text-lg font-semibold mb-3"> Data Table</h2>
              <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-200">
                  <thead class="bg-gray-100">
                      <tr>
                        <th class="text-left px-4 py-2 border-b">ID</th>
                        <th class="text-left px-4 py-2 border-b">Name</th>
                        <th class="text-left px-4 py-2 border-b">Status</th>
                        <th class="text-left px-4 py-2 border-b">Action</th>
                      </tr>
                  </thead>
                  <tbody>
                    <tr class="hover:bg-gray-50">
                      <td class="px-4 py-2 border-b">1</td>
                      <td class="px-4 py-2 border-b">John Doe</td>
                      <td class="px-4 py-2 border-b"><span class="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">Active</span></td>
                      <td class="px-4 py-2 border-b"><button class="text-blue-600 hover:underline">Edit</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          <div class="bg-white p-4 rounded shadow">
            <h2 class="text-lg font-semibold mb-3">Input Section</h2>
            <div class="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                placeholder="Enter text..."
                class="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Submit
              </button>
              <button class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
    
            
      </main>
            </div>
        </>
  )
}

export default Contact;