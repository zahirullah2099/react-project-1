import React from 'react'

function Newsletter() {
  return (
    <div className='bg-gradient-to-r from-blue-500 to-blue-700 py-[60px] mb-4'>
        <div className='pl-3 max-w-[1240px] md:flex justify-between items-center'>
                <div className='text-white p-3'>
                    <h1 className='font-bold text-[20px] md:text-[40px]'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing 
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur.
                    </p>
                </div>
                <div className='mt-2'> 
                    <input type="text" className='px-4 py-2 rounded m-2 text-slate-600 focus:outline-none' placeholder="Email"/>
                               <button className='bg-[#050505] px-4 py-2 rounded-md mt-4 text-white'>Learn More</button>
                               <p className='text-white mt-4'>
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. <br />
                                <a href="" className='text-black'> Privacy Policy</a>
                               </p>
                               
                </div>
        </div>
    </div>
  )
}

export default Newsletter