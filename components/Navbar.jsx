import React from "react";
import Container from "./Container";
import Image from "next/image";
import { FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { Roboto } from "next/font/google";
import logo from "../assets/logo.png";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const Navbar = () => {
  return (
    <nav className={`bg-white ${roboto.className} shadow-sm relative z-50`}>
      <Container>
        <div className="flex items-center justify-between py-4 relative">
          {/* Logo */}
          <div className="flex items-center gap-2 w-[218px] h-[48px] z-50">
            <Image
              src={logo}
              alt="logo"
              width={218}
              height={48}
              className="object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-12 text-gray-700 font-medium">
            <li className="hover:text-[#CE4E61] cursor-pointer">Home</li>
            <li className="hover:text-[#CE4E61] cursor-pointer">Shop</li>
            <li className="hover:text-[#CE4E61] cursor-pointer">Product</li>
            <li className="relative group hover:text-[#CE4E61] cursor-pointer">
              Blog
              <ul className="absolute left-0 mt-2 hidden group-hover:flex flex-col bg-white shadow-md rounded-lg w-32 z-10">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Blog 1</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Blog 2</li>
              </ul>
            </li>
            <li className="hover:text-[#CE4E61] cursor-pointer">Contact Us</li>
          </ul>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-4">
            <FiSearch className="w-5 h-5 cursor-pointer hover:text-[#CE4E61] transition-colors" />
            <FiShoppingBag className="w-5 h-5 cursor-pointer hover:text-[#CE4E61] transition-colors" />
            <FiUser className="w-5 h-5 cursor-pointer hover:text-[#CE4E61] transition-colors" />
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden relative z-50">
            <input type="checkbox" id="menu-toggle" className="hidden peer" />
            <label
              htmlFor="menu-toggle"
              className="flex flex-col w-6 h-6 justify-between cursor-pointer relative z-50"
            >
              <span className="block h-0.5 w-full bg-gray-700 transform transition-all duration-300 origin-center peer-checked:rotate-45 peer-checked:translate-y-2.5"></span>
              <span className="block h-0.5 w-full bg-gray-700 transition-all duration-300 peer-checked:opacity-0"></span>
              <span className="block h-0.5 w-full bg-gray-700 transform transition-all duration-300 origin-center peer-checked:-rotate-45 peer-checked:-translate-y-2.5"></span>
            </label>

            {/* Sliding Right Menu */}
            <div className="fixed top-0 right-0 h-full w-1/2 bg-white shadow-lg transform translate-x-full transition-transform duration-300 peer-checked:translate-x-0 z-40">
              <ul className="flex flex-col mt-20 gap-6 p-6 text-gray-700 font-medium">
                <li className="hover:text-[#CE4E61] cursor-pointer">Home</li>
                <li className="hover:text-[#CE4E61] cursor-pointer">Shop</li>
                <li className="hover:text-[#CE4E61] cursor-pointer">Product</li>
                <li className="relative group hover:text-[#CE4E61] cursor-pointer">
                  Blog
                  <ul className="mt-2 bg-white shadow-md rounded-lg hidden group-hover:flex flex-col">
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Blog 1</li>
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Blog 2</li>
                  </ul>
                </li>
                <li className="hover:text-[#CE4E61] cursor-pointer">Contact Us</li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
