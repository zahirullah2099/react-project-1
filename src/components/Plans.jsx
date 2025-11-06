import React from "react";

function Plans({ title, price, features, icon }) {
  return (  
        <div className="shadow-xl h-[300px] border border-gray-300 rounded-xl bg-slate-300 hover:scale-105 duration-300 p-5 mb-4">
        <h2 className="text-2xl font-bold text-start">{title}</h2>
      <p className="text-start text-3xl my-4">${price}</p>
      <p>{features}</p>
      <div className="flex justify-start">
        <button className="bg-blue-600 text-white px-4 py-2 mt-6 rounded flex items-center gap-2 hover:bg-blue-800 duration-150]">Start Trial{icon}</button>
      </div>
        </div> 
  );
}

export default Plans;
