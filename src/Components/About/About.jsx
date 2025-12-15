import React from 'react'
import { FaStar } from "react-icons/fa";


export default function About() {
  return (
    <>
    <div className="container h-170 bg-[rgb(26,188,156)] relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center w-3/4">
                <div className="content">
                    <h1 className='font-extrabold text-white text-4xl mt-10'>ABOUT COMPONENT</h1>
                    <div className="lines mt-2 flex justify-center">
                        <div className="line w-30 h-1 bg-white mt-5"></div>
                        <FaStar className="text-white text-2xl m-3" />
                        <div className="line w-30 h-1 bg-white mt-5"></div>
                    </div>
                </div>  
                <div className="flex gap-2">
                    <div className='w-1/2 text-white'>
                        <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                    </div>    
                    <div className='w-1/2 text-white'>
                        <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                    </div>    
                </div>                   
            </div>
        </div>
    </>
  )
}
