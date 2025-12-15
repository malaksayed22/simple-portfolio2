import React from 'react'
import logo from '../../assets/logo.png'
import { FaStar } from "react-icons/fa";


export default function Home(){
  return (
    <>
    <div className="container h-170 bg-[rgb(26,188,156)] relative">
        <div className="pt-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center">
            <img src={logo} alt="logo" />
            <div className="content">
                <h1 className='font-extrabold text-white text-4xl mt-10'>START FRAMEWORK</h1>
                <div className="lines mt-2 flex justify-center">
                    <div className="line w-30 h-1 bg-white mt-5"></div>
                    <FaStar className="text-white text-2xl m-3" />
                    <div className="line w-30 h-1 bg-white mt-5"></div>
                </div>
                <p className='text-white'>Graphic Artist - Web Designer - Illustrator</p>
            </div>           
        </div>
    </div>
    </>
  )
}
