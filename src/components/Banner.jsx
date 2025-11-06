import React from "react";
import { ReactTyped } from "react-typed";

function Banner() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-[100px]">
        <div className="max-w-[1240px] my-[100px] mx-auto text-center font-bold px-4">
          <div className="text-2xl sm:text-3xl md:text-4xl mt-4">
            Learn with Us
          </div>
          <h1 className="text-white font-bold text-4xl sm:text-5xl md:text-6xl mt-4">
            Grow with us
          </h1>
          <div className="text-white text-xl sm:text-2xl md:text-4xl mt-4 px-3">
            Learn
            <ReactTyped className="text-yellow-300 font-bold pl-2"
              strings={[
                "React JS",
                "Tailwind CSS",
                "JavaScript",
              ]}
              typeSpeed={60}
              backSpeed={60} 
              loop
            >
            </ReactTyped>
          </div>
           <button className='bg-[#050505] text-white px-4 py-2 rounded-md mt-4'>Learn More</button>
        </div>
      </div>
    </>
  );
}

export default Banner;
