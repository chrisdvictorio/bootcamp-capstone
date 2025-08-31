import React from "react";
import { Link } from "react-router-dom";

import logo from "../assets/ship.png";

const Header = () => {
  return (
    <header className="sticky top-0 py-6 px-8 md:px-12 xl:px-36 flex items-center justify-between z-50 shadow-md bg-[white]">
      <Link to={"/"}>
        <div className="flex items-center gap-2">
          <img src={logo} alt="logo" className="size-8" />
          <h2 className="font-semibold">Container Shipping</h2>
        </div>
      </Link>
      <div className="flex items-center gap-4">
        <Link
          to={"/register"}
          className="px-4 py-1 rounded-md border border-[#DFDEDA] hover:bg-gray-200"
        >
          Register
        </Link>
        <Link
          to={"/login"}
          className="px-4 py-1 rounded-md border bg-[#2A8E9E] hover:bg-[#023347] text-white"
        >
          Login
        </Link>
      </div>
    </header>
  );
};

export default Header;
