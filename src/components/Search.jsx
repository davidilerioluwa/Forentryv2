import React from "react";
import { BsSliders, BsBriefcase } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";

function Search() {
  return (
    <section className="w-full bg-dblue drop-shadow-lg relative z-10 py-4 px-4 lg:px-12 xl:px-20  rounded-md">
      <form
        action=""
        className="flex gap-2 lg:gap-0 justify-around w-full"
      >
        <div className="bg-white flex flex-row items-center h-fit gap-1 sm:gap-3 w-4/5 p-1 sm:p-2 rounded-lg">
          <div className="text-2xl bg-dblue rounded-md p-2 text-white hidden sm:block">
            <BsSliders />
          </div>
          <div className="flex items-center w-full md:w-1/2  bg-white rounded-md">
            <span className="md:text-2xl lg:ml-5">
              <BsBriefcase />
            </span>
            <input
              type="text"
              className="ml-1 sm:ml-2  w-full outline-0 text-xs lg:text-sm xl:text-base"
              placeholder="Enter Job title or keywords or company name"
            />
          </div>
          <div className="border-l-2 h-10 border-dgray"></div>
          <div className="flex items-center text-dgray bg-white rounded-md md:p-4">
            <span className="md:text-2xl">
              <IoLocationOutline />
            </span>
            <input
              type="text"
              className="text-dgray w-full outline-0 p-1 text-xs lg:text-sm xl:text-base "
              placeholder="Location"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-20 sm:w-24 md:w-40 h-12 bg-white text-dblue font-bold md:text-black md:font-normal hover:text-dblue rounded-lg text-xs sm:text-sm md:text-lg my-auto"
        >
          Find Jobs
        </button>
      </form>
    </section>
  );
}

export default Search;
