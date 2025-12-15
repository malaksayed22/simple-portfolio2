import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGoogle } from "react-icons/fa";

export default function Footer() {
  return (
    <>
    <div className="container relative bg-[#2c3e50] h-90 flex justify-center items-center">
      <div className="flex gap-30 mb-15">
        <div className="w-1/3 text-center text-white">
          <h1 className='font-bold text-2xl'>LOCATION</h1>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="w-1/3 text-center text-white">
          <h1 className='font-bold text-2xl'>AROUND THE WEB</h1>
          <div className="icons flex justify-center">
            <div className='w-9 h-9 rounded-full border-white border-2 m-2'>
              <div className="pt-1 ps-1">
                <FaFacebookF className="w-6 h-6" />
              </div>
            </div>
            <div className='w-9 h-9 rounded-full border-white border-2 m-2'>
              <div className="pt-1 ps-1">
                <FaTwitter className="w-6 h-6" />
              </div>
            </div>
            <div className='w-9 h-9 rounded-full border-white border-2 m-2'>
              <div className="pt-1 ps-1">
                <FaLinkedinIn className="w-6 h-6" />
              </div>
            </div>
            <div className='w-9 h-9 rounded-full border-white border-2 m-2'>
              <div className="pt-1 ps-1">
                <FaGoogle className="w-6 h-6" />
              </div>
            </div>
          </div>

        </div>
        <div className="w-1/3 text-center text-white">
          <h1 className='font-bold text-2xl'>ABOUT FREELANCER</h1>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
        
      </div>

      <div className="footer-end w-full mt-10 h-20 absolute bottom-0 start-0 end-0 bg-slate-800 text-center">
        <h1 className='text-white mt-6'>Copyright © Your Website 2025</h1>
      </div>
    </div>
    
    </>
  )
}
