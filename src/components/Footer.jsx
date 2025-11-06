import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function FooterSection() {
  return (
    <div className="w-full bg-blue-700 mt-5 py-10 px-4 text-white">
      <div className="max-w-[1024px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 py-6">
        {/* First Column */}
        <div className="md:col-span-1 ">
          <h2 className="text-2xl font-bold mb-4 text-black">DesignByMe</h2>
          <p className="mb-4">
            Building reliable and creative solutions for your business growth.
          </p>
          <div className="flex gap-4 text-xl">
            <FaFacebook className="hover:text-gray-300 cursor-pointer" />
            <FaTwitter className="hover:text-gray-300 cursor-pointer" />
            <FaInstagram className="hover:text-gray-300 cursor-pointer" />
            <FaLinkedin className="hover:text-gray-300 cursor-pointer" />
          </div>
        </div>

        {/* Second Column */}
        <div className="">
          <h3 className="text-xl font-semibold mb-3 text-black">Company</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:underline">About Us</li>
            <li className="cursor-pointer hover:underline">Careers</li>
            <li className="cursor-pointer hover:underline">Blog</li>
            <li className="cursor-pointer hover:underline">Press</li>
          </ul>
        </div>

        {/* Third Column */}
        <div className="">
          <h3 className="text-xl font-semibold mb-3 text-black">Resources</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:underline">Documentation</li>
            <li className="cursor-pointer hover:underline">Tutorials</li>
            <li className="cursor-pointer hover:underline">Support</li>
            <li className="cursor-pointer hover:underline">FAQs</li>
          </ul>
        </div>

        {/* Fourth Column */}
        <div className="">
          <h3 className="text-xl font-semibold mb-3 text-black">Contact</h3>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:underline">Help Center</li>
            <li className="cursor-pointer hover:underline">Email Us</li>
            <li className="cursor-pointer hover:underline">Call Us</li>
            <li className="cursor-pointer hover:underline">Location</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FooterSection;
