
import React from 'react'


export default function Authorcard(
{ img,
  post,
  title,
  excerpt,
  date,
  readTime,
  author,
  role,
  avatar,
  category,}
) {
  return (
          <div className="bg-[#171716] w-full min-h-35 border border-[#635f5d] flex flex-col justify-between items-center p-3 rounded-2xl">
            <div className='bg-gray-800 w-35 h-35 rounded-full overflow-hidden border-4 border-gray-600'>
                <img src={avatar} alt="" className='w-full h-full object-cover object-top' />
            </div>
            <h5 className='text-white font-bold'>{author}</h5>
            <p className='text-amber-600'>{role}</p>
            <div className='flex justify-center items-center gap-3'>
                <a href='' className=" flex justify-center items-center rounded-2xl border border-#525050 text-[18px] font-bold text-[#525050] bg-[#2c2b2b] hover:bg-amber-500 w-12 h-12 cursor-pointer transition duration-300 whitespace-nowrap hover:scale-110">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href='' className="flex justify-center items-center rounded-2xl border border-#525050 text-[18px] font-bold text-[#525050] bg-[#2c2b2b] hover:bg-amber-500 w-12 h-12 cursor-pointer transition duration-300 whitespace-nowrap hover:scale-110">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href='' className="flex justify-center items-center rounded-2xl border border-#525050  text-[18px] font-bold text-[#525050] bg-[#2c2b2b] hover:bg-amber-500 w-12 h-12 cursor-pointer transition duration-300 whitespace-nowrap hover:scale-110">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>  )
}
