import React from 'react'
import laptop from '../assets/img/Laptop.jpg'

function Experts() {
  return (
    <>
    <div className="max-w-[1240px] mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
  <div className="w-full flex justify-center">
    <img src={laptop} alt="laptop" className="w-[250px] sm:w-[300px] md:w-[350px]" />
  </div>

  <div className="p-4 flex flex-col justify-center text-center md:text-left">
    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#402dec] my-2">
      Learn From Experts
    </h1>
    <p className="my-2 text-[#402dec] ">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.
    </p>
    <button className="bg-[#402dec] text-white px-6 py-2 rounded-md mt-4 w-fit mx-auto md:mx-0">
      Learn More
    </button>
  </div>
</div>

    </>
  )
}

export default Experts