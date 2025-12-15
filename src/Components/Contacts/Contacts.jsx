import React from 'react'

export default function Contacts() {
  return (
    <>
    <div className="container h-140 bg-white overflow-auto">
      <form className='flex flex-col justify-center items-center mt-40 w-full gap-10 absolute'>
        <input
        type="email"
        placeholder="userName"
        className="w-1/2 py-2 border-b border-gray-300 rounded-md outline-none text-gray-500"
        />
        <input
        type="email"
        placeholder="userAge"
        className="w-1/2 py-2 border-b border-gray-300 rounded-md outline-none text-gray-500"
        />
        <input
        type="email"
        placeholder="userEmail"
        className="w-1/2 py-2 border-b border-gray-300 rounded-md outline-none text-gray-500"
        />
        <input
        type="email"
        placeholder="userPassword"
        className="w-1/2 py-2 border-b border-gray-300 rounded-md outline-none text-gray-500"
        />
        <button class="bg-[rgb(26,188,156)] text-white px-4 py-2 rounded relative left-0">
         Send Message
        </button>
      </form>
      
    </div>
    </>
  )
}
