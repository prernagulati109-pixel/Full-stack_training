import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-black/80 backdrop-blur-md fixed w-full z-50">
      
      <h1 className="text-2xl font-bold">
        Emma<span className="text-purple-500">Watson</span>
      </h1>

      <ul className="hidden md:flex gap-8 text-gray-300">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">About</li>
        <li className="hover:text-white cursor-pointer">Skills</li>
        <li className="hover:text-white cursor-pointer">Projects</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
