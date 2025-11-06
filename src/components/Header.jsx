import React, {useState} from "react"; 
import { CiMenuFries } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";

function Header() {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 shadow-md p-4">
        <div className="flex max-w-[1240px] py-[10px] text-white  justify-between items-center mx-auto">
          <div className="text-3xl font-extrabold tracking-wide hover:scale-105 duration-300 cursor-pointer">
            DesignByMe
          </div>

          {toggle ? 
            <IoMdClose onClick={()=> setToggle(!toggle)} className="text-3xl font-bold md:hidden block" />
           : 
            <CiMenuFries onClick={() => setToggle(!toggle)}  className="text-3xl font-bold md:hidden block" />
          }

          <ul className="hidden md:flex gap-6 text-lg font-medium">
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition">
              Home
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition">
              Company
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition">
              Resource
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition">
              About
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition">
              Contact
            </li>
          </ul>

          {/* Responsive menu */}
          <ul className={`md:hidden gap-6 text-lg font-medium fixed bg-black top-[88px] w-full h-screen ${toggle ? 'left-0' : 'left-[-100%]'} transition-all duration-500 ease-in-out`}>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition p-5">
              Home 
            </li> 
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition p-5">
              Company
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition p-5">
              Resource
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition p-5">
              About
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer transition p-5">
              Contact
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;
