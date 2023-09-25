import React from "react";
import { BsSliders, BsBriefcase } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";

function Search() {
  return (
    <section className="w-full bg-dblue drop-shadow-lg relative z-10 p-4 rounded-md">
      <form action="" className="bg-dblue flex gap-6 justify-center h-20">
        <div className="bg-white flex flex-row gap-3 lg:w-4/5 p-3 rounded-lg">
          <div className="text-4xl bg-dblue p-2 text-white">
            <BsSliders />
          </div>
          <div className="flex items-center w-full bg-white rounded-md md:p2 text-dgray">
            <span className="md:text-2xl lg:ml-5">
              <BsBriefcase />
            </span>
            <input
              type="text"
              className="ml-2 lg:p-2 lg:h-10 w-full outline-0 p-1 lg:text-base"
              placeholder="Enter Job title, keywords or company name"
            />
          </div>
          <div className=" border-l-2 border-dgray hidden md:inline"></div>
          <div className="flex items-center text-dgray  bg-white rounded-md md:p-4 hidden md:flex">
            <span className="md:text-2xl">
              <IoLocationOutline />
            </span>
            <input
              type="text"
              className="lg:p-2 lg:h-10 text-dgray w-full outline-0 p-1 text-xs lg:text-base "
              placeholder="Location"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-white hover:text-dblue rounded-full text-sm md:text-lg w-40 h-14 my-auto"
        >
          Find Jobs
        </button>
      </form>
    </section>
  );
}

export default Search;
