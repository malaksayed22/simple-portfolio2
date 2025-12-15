import React from 'react'
import port1 from '../../assets/port1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'
import { FaStar } from 'react-icons/fa'
import { FaPlus } from "react-icons/fa";

export default function Portfolio() {
  return (
    <>
    <div className="container text-center mb-20 mt-40">

        <h1 className='font-extrabold text-[#2c3e50] text-4xl'>PORTFOLIO COMPONENT</h1>
        <div className="lines mt-2 flex justify-center">
            <div className="line w-30 h-1 bg-[#2c3e50] mt-5"></div>
                <FaStar className="text-[#2c3e50] text-2xl m-3" />
            <div className="line w-30 h-1 bg-[#2c3e50] mt-5"></div>
        </div>

        <div className="images flex items-center justify-center gap-10">
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port1} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port2} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port3} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>           
        </div>
        <div className="images flex items-center justify-center gap-10 mt-10">
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port3} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port1} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>
            <div className="w-1/4 relative group overflow-hidden cursor-pointer">
                <img src={port2} alt="photo" className='rounded-xl'/>
                <div className="absolute inset-0 bg-[rgba(26,188,156,0.87)] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <FaPlus className="text-white text-8xl" />
                </div>
            </div>           
        </div>
        
    </div>
    </>
  )
}
