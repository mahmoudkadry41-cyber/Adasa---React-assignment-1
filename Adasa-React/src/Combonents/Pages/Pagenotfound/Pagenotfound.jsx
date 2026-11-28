import React from 'react'
import { Link } from 'react-router'
export default function Pagenotfound() {
  return (
<div className='w-full h-screen bg-[#161616] flex flex-col justify-center items-center gap-4'>
    <h1 className='text-white text-9xl font-bold'>404</h1>
    <p className='text-white text-2xl font-bold text-center'>Sorry we couldn't find this page</p>
    <Link to="/home" className='flex justify-center items-center bg-amber-500 w-40 p-5 text-2xl rounded-2xl hover:-translate-y-1 transition duration-300 cursor-pointer '>الرئيسية</Link>
</div>
  )
}
