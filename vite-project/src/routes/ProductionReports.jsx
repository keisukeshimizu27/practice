import React from 'react'
import { useState } from 'react';
import './ProductionReports.css'
import { Link } from "react-router-dom";
import gpisicon from '../assets/icons/gpisicon.png'
import hideicon from '../assets/icons/hideicon.png'
function ProductionReports() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const periodEnds = new Date(today.getFullYear(), 11, 31);
    const [isOpen, setIsOpen] = useState(false);
    const [isHide, setIsHide] = useState(false);
    const [isVisiblePD, setIsVisiblePD] = useState(false);
    const [isVisibleACS, setIsVisibleACS] = useState(false);
    const [isVisibleAD, setIsVisibleAD] = useState(false);
    const [isVisibleRep, setIsVisibleRep] = useState(false);
    const [isVisibleRem, setIsVisibleRem] = useState(false);
    const [isVisibleCCC, setIsVisibleCCC] = useState(false);
    const policies = [
            {   policyNo: "001", entryNo: "A1", entryDate: today.toISOString().split("T")[0], issuedDate: tomorrow.toISOString().split("T")[0],
                agent: "John", periodStart: today.toISOString().split("T")[0], periodEnd: periodEnds.toISOString().split("T")[0],
                principal: "ABC Corp", plateNo: "XYZ123", make: "Toyota", type: "Sedan",
                premium: "10,000",outstanding: "2,000", balance: "8,000",
            },
            {   policyNo: "002", entryNo: "A2", entryDate: today.toISOString().split("T")[0], issuedDate: tomorrow.toISOString().split("T")[0],
                agent: "Kei", periodStart: today.toISOString().split("T")[0], periodEnd: periodEnds.toISOString().split("T")[0],
                principal: "DEF Corp", plateNo: "ABC123", make: "Toyota", type: "Sedan",
                premium: "10,000",outstanding: "2,000", balance: "8,000",
            },
            {   policyNo: "003", entryNo: "A3", entryDate: today.toISOString().split("T")[0], issuedDate: tomorrow.toISOString().split("T")[0],
                agent: "Baste", periodStart: today.toISOString().split("T")[0], periodEnd: periodEnds.toISOString().split("T")[0],
                principal: "GHI Corp", plateNo: "QWE123", make: "Toyota", type: "Sedan",
                premium: "10,000",outstanding: "2,000", balance: "8,000",
            },
    ];

    const paymentData = [
    {
        tarNo: "TAR-001", tarDate: "2026-01-05", tarAmount: "5,000",
        prNo: "PR-101", prDate: "2026-01-06", prAmount: "5,000",
        dmNo: "DM-201", dmDate: "2026-01-07", dmAmount: "2,000",
        cmNo: "CM-301", cmDate: "2026-01-08", cmAmount: "1,000",
        checkBank: "BDO", checkNo: "CHK-9001", checkDate: "2026-01-10",
        checkAmount: "2,000", checkStatus: "Cleared",
    },
    {
        tarNo: "TAR-002", tarDate: "2026-02-03", tarAmount: "8,000",
        prNo: "PR-102", prDate: "2026-02-04", prAmount: "8,000",
        dmNo: "DM-202", dmDate: "2026-02-05", dmAmount: "3,000",
        cmNo: "CM-302", cmDate: "2026-02-06", cmAmount: "1,500",
        checkBank: "BPI", checkNo: "CHK-9002", checkDate: "2026-02-09", 
        checkAmount: "3,500",checkStatus: "Pending",
    },
    {
        tarNo: "TAR-003", tarDate: "2026-03-01", tarAmount: "10,000",
        prNo: "PR-103", prDate: "2026-03-02", prAmount: "10,000",
        dmNo: "DM-203", dmDate: "2026-03-03", dmAmount: "4,000",
        cmNo: "CM-303", cmDate: "2026-03-04", cmAmount: "2,000",
        checkBank: "Metrobank", checkNo: "CHK-9003", checkDate: "2026-03-06", 
        checkAmount: "4,000", checkStatus: "Deposited",
    },
    ];


    const toggleVisibilityPD =() =>{ setIsVisiblePD(true);
      setIsVisibleACS(false);
      setIsVisibleAD(false);
      setIsVisibleRep(false);
      setIsVisibleRem(false);
      setIsVisibleCCC(false);
    };
    const toggleVisibilityACS =() => {setIsVisibleACS(true);
        setIsVisiblePD(false);
        setIsVisibleAD(false);
        setIsVisibleRep(false);
        setIsVisibleRem(false);
        setIsVisibleCCC(false);
    };
    const toggleVisibilityAD =() =>{ setIsVisibleAD(true);
        setIsVisiblePD(false);
        setIsVisibleACS(false);
        setIsVisibleRep(false);
        setIsVisibleRem(false);
        setIsVisibleCCC(false);
    };
    const toggleVisibilityRep =() => {setIsVisibleRep(true);
        setIsVisiblePD(false);
        setIsVisibleACS(false);
        setIsVisibleAD(false);
        setIsVisibleRem(false);
        setIsVisibleCCC(false);
    };
    const toggleVisibilityRem =() => {setIsVisibleRem(true);
        setIsVisiblePD(false);
        setIsVisibleACS(false);
        setIsVisibleAD(false);
        setIsVisibleRep(false);
        setIsVisibleCCC(false);
    };
    const toggleVisibilityCCC =() => {setIsVisibleCCC(true);
        setIsVisiblePD(false);
        setIsVisibleACS(false);
        setIsVisibleAD(false);
        setIsVisibleRep(false);
        setIsVisibleRem(false);
    };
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
        <aside className={`fixed top-20 left-0 w-64 h-[calc(100vh-5rem)] bg-white shadow-md transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "-translate-x-full"}`} onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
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
  
    <div id="overlay" class="fixed inset-0 bg-black bg-opacity-30 hidden z-30 md:hidden"></div>
        
    <main className={`flex-1 space-y-6 transition-all duration-300 p-6 ${isOpen ? "ml-64" : "ml-0"}`}>
        <div class="bg-white p-4 rounded shadow">
          <h2 class="text-lg font-semibold mb-3">Overview</h2>
        
          <div className='grid grid-cols-7 gap-10 text-center text-xs px-4 py-4'>
            <select name="" id="" className='border rounded'>
                <option value="">a</option>
                <option value="">a</option>
                <option value="">a</option>
                <option value="">a</option>
                <option value="">a</option>
                <option value="">a</option>
            </select>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityPD}>Payment Distribution</button>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityACS}>Agent's Commission Status</button>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityAD}>Account Details</button>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityRep}>Reports</button>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityRem}>Remittance</button>
            <button className='hover:text-red-600 focus:text-red-600 focus:bg-gray-200 hover:bg-gray-200 rounded'onClick={toggleVisibilityCCC}>CC Conversation</button>
          </div>
        <div className='border-2 border-white bg-[#e53c38] w-full h-3 justify-center text-center mb-0'></div>
        <div className='bg-gray-100 gap-0 m-0'><button className="bg-gray-300 rounded hover:bg-gray-400 py-1 px-2 pr-3 text-xs m-1 ml-4 flex items-center gap-2" onClick={()=> setIsHide(prev => !prev)}>  <img src={hideicon} width={10} /><span>{isHide ? "Show Table" : "Hide Table "}</span></button></div>

        {!isHide && (<div>
          <div class="overflow-x-auto h-64">
            <table class="w-full border-separate border-spacing-0">
              <thead className="bg-gray-100 text-center text-white sticky top-0">
                <tr>
                    <th className="px-4 py-2 border-r border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Policy No</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={2}>Entry</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Issued Date</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Agent</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={2}>Period</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Principal</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Plate No</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Make</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Type</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Premium</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Outstanding</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" rowSpan={2}>Balance after PDC</th>
                </tr>
                <tr>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Start</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">End</th>
                </tr>
                </thead>

              <tbody>
                 {policies.map((item, index) => (
                <tr key={index} class="hover:bg-gray-50 text-center text-xs">
                  <td class="px-4 py-2 border-b border-gray-400">{item.policyNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.entryNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.entryDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.issuedDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.agent}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.periodStart}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.periodEnd}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400 ">{item.principal}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.plateNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.make}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.type}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.premium}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.outstanding}</td>
                  <td class="px-4 py-2 border-b border-gray-400">{item.balance}</td>
                </tr>
                 ))}
                
              </tbody>
            </table>
          </div>
          </div>
        )}
        <div className='border-2 border-white bg-[#e53c38] w-full h-3 mt-6 justify-center text-center'></div>
        </div>
        
        
        <div>
            {isVisiblePD && 
            <div class="overflow-x-auto h-64 bg-white p-4 rounded shadow">
            <table class="w-full border-separate border-spacing-0">
              <thead className="bg-gray-100 text-center text-white sticky top-0">
                <tr>
                    <th className="px-4 py-2 border-r border-gray-400 bg-[#e53c38] text-sm" colSpan={3}>TAR</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={3}>PR</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={3}>DM</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={3}>CM</th>
                    <th className="px-4 py-2 border-x border-gray-400 bg-[#e53c38] text-sm" colSpan={5}>Check</th>
                </tr>
                <tr>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Amount</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Amount</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Amount</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Amount</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Bank</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">No</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Date</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Amount</th>
                    <th className="px-4 py-2 border-x border-t border-gray-400 bg-[#e53c38] text-sm">Status</th>
                </tr>
                </thead>

              <tbody>
                 {paymentData.map((item, index) => (
                <tr key={index} class="hover:bg-gray-50 text-center text-xs">
                  <td class="px-4 py-2 border-b border-gray-400">{item.tarNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.tarDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.tarAmount}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.prNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.prDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.prAmount}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.dmNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400 ">{item.dmDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.dmAmount}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.cmNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.cmDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.cmAmount}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.checkBank}</td>
                  <td class="px-4 py-2 border-b border-gray-400">{item.checkNo}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.checkDate}</td>
                  <td class="px-4 py-2 border-b border-x border-gray-400">{item.checkAmount}</td>
                  <td class="px-4 py-2 border-b border-gray-400">{item.checkStatus}</td>
                </tr>
                 ))}
                
              </tbody>
            </table>
            <div className='border-2 border-white bg-[#e53c38] w-full h-3 mt-6 justify-center text-center'>
          </div>
        </div>
            }
        
            {isVisibleACS && <div><p>ACS</p><p>ACS</p></div>}
            {isVisibleAD && <div className='bg-white p-4 rounded shadow'><p className='text-[#e53c38] PlayfairDisplay font-extrabold py-2 px-4 text-lg'>Motor Car</p> <div className='grid grid-cols-3'>
                <div>
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Policy no.</h1>
                <input
                type="text"
                placeholder="Enter text..."
                class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-54 gap-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Year</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Make</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Type</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Engine no.</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Serial no.</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Color</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <div className='m-5'></div>
                </div>
                <div>
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>C T P L</h1>
                <input
                type="text"
                placeholder="Enter text..."
                class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-54 gap-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>L & D</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Thef</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>B I</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>P D</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>P A</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Others</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <div className='m-5'></div>
                </div>
                <div>
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Total</h1>
                <input
                type="text"
                placeholder="Enter text..."
                class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-54 gap-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Docs Stamps</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Prem Tax</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Mun Tax</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Others 1</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Amount due</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <h1 className='text-s font-semibold my-3 ml-3 Oswald'>Address</h1>
                <input
                    type="text"
                    placeholder="Enter text..."
                    class="flex-1 border border-gray-300 rounded px-2 py-1 ml-3 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
                <div className='m-5'></div>
                </div>
            </div>
            </div>}
            {isVisibleRep && <p>Rep</p>} 
            {isVisibleRem && <p>Rem</p>} 
            {isVisibleCCC && <p>CCC</p>} 
        </div>

    </main>
    </div>
    </>
  )
}

export default ProductionReports;