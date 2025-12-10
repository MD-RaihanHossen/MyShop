import { useState } from "react";
import {
  FiMenu,
  FiHeart,
  FiUser,
  FiShoppingBag,
  FiHome,
  FiLayers,
  FiCpu,
  FiTrendingUp,
} from "react-icons/fi";
import CategoryNav from "./CategoryNav";
import { Link } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <nav className="w-full border-b bg-[#FFFFFF] shadow-sm">
        <div className="container mx-auto px-4 py-3 flex gap-2 items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <label
              htmlFor="drawer-menu"
              className="md:hidden text-2xl cursor-pointer text-[#4DA6E6]"
              onClick={() => setOpen(true)}
            >
              <FiMenu />
            </label>

            <div className="flex items-center gap-1 text-2xl font-semibold">
              <span className="text-[#222222]">VanStreet</span>
              <span className="text-[#2196F3] flex items-center gap-1">
                BD <FiShoppingBag />
              </span>
            </div>
          </div>

          {/* SEARCH */}
          <div className="hidden md:flex flex-1 max-w-2xl m-auto">
            <div className="flex w-full border rounded-lg overflow-hidden">
              <select className="border-r pl-1 py-2 bg-[#F5F5F5] outline-none text-[#222]">
                <option>All</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>

              <input
                type="text"
                placeholder="I'm shopping for..."
                className="flex-1 px-3 py-2 outline-none text-[#222]"
              />

              <button className="bg-[#2196F3] hover:bg-[#1976D2] text-white px-6 md:px-4 lg:px-6">
                Search
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center justify-center gap-6 text-xl">
            <div className="relative cursor-pointer text-[#4DA6E6]">
              <FiHeart />
              <span className="absolute -top-2 -right-3 bg-[#2196F3] text-white text-xs rounded-full px-1">
                0
              </span>
            </div>

            <div className="relative cursor-pointer text-[#4DA6E6]">
              <FiShoppingBag />
              <span className="absolute -top-2 -right-3 bg-[#2196F3] text-white text-xs rounded-full px-1">
                0
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 cursor-pointer">

              <Link to={'/login'}><FiUser className="transition duration-300 text-[#222] hover:text-[#1976D2]" /></Link>

              <span className="text-sm md:font-bold text-[#222]  transition duration-300">
                <Link to="/login" className="hover:text-[#1976D2] transition duration-300">Log in</Link> <span className="md:hidden lg:inline">/</span> 
                <Link to="/signup" className="hover:text-[#1976D2] transition duration-300 lg:ml-1 md:ml-0">Register</Link>
              </span>
            </div>

          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="md:hidden z-50 px-4 pb-3">
          <input
            type="text"
            placeholder="Search..."
            className="input input-bordered w-full text-[#222]"
          />
        </div>

        {/* Drawer toggle input */}
        <input
          id="drawer-menu"
          type="checkbox"
          className="drawer-toggle"
          checked={open}
          readOnly
        />

        {/* CLICK OUTSIDE TO CLOSE */}
        {open && (
          <label
            htmlFor="drawer-menu"
            className="fixed inset-0 bg-[#4DA6E6]/20 backdrop-blur-sm z-40"
            onClick={() => setOpen(false)}
          ></label>
        )}

        {/* LEFT DRAWER */}
        <div
          className={`fixed top-0 left-0 h-full w-64 
          bg-white/90 backdrop-blur-xl shadow-xl z-50 
          transition-all duration-300 
          ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Close Button */}
          <button
            className="btn btn-sm btn-circle absolute right-3 top-3 bg-white/60 backdrop-blur-md text-[#2196F3]"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          {/* Menu */}
          <ul className="menu p-4 text-lg font-medium">
            <li className="font-bold text-xl mb-2 text-[#4DA6E6]">Menu</li>

            <li><a className="flex items-center gap-2 text-[#222]"><FiLayers /> All Categories</a></li>
            <li><a className="flex items-center gap-2 text-[#222]"><FiCpu /> Electronics</a></li>
            <li><a className="flex items-center gap-2 text-[#222]"><FiTrendingUp /> Fashion</a></li>
            <li><a className="flex items-center gap-2 text-[#222]"><FiHome /> Home</a></li>

            <li className="mt-4 border-t pt-3">
              <a className="flex items-center gap-2 text-[#222]">
                <FiUser className="text-xl" />
                Log in / Register
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <CategoryNav />
    </div>
  );
};

export default Navbar;
