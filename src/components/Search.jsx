import React from "react";
import { useState } from "react";
import { BsSliders, BsBriefcase,BsCaretDown } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import Select from "react-select"

function Search() {
  const [showFilter,setShowFilter]=useState(false)
  return (
    <section className="w-full bg-lgray flex flex-col gap-1">
      <SearchFilter showFilter={showFilter} setShowFilter={setShowFilter}/>
     
      <div className="w-full bg-dblue drop-shadow-lg relative z-10 py-4 px-4 lg:px-12 xl:px-20  rounded-md">
      <form
        action=""
        className="flex gap-2 lg:gap-0 justify-around w-full"
      >
        <div className="bg-white flex flex-row items-center h-fit gap-1 sm:gap-3 w-4/5 p-1 sm:p-2 rounded-lg">
          <div className="text-2xl bg-dblue rounded-md p-2 text-white hidden sm:block cursor-pointer" onClick={()=>setShowFilter(true)}>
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
    </div>
      <div className="w-full bg-white drop-shadow-md rounded-md text-center text-dblue sm:hidden cursor-pointer" onClick={()=>setShowFilter(true)}>Search filter</div>
  </section>
  );
}

const SearchFilter=({showFilter,setShowFilter})=>{
  return(
    <div className={`fixed flex items-center justify-center h-screen w-screen bg-black top-0 left-0 z-40 p-4 ${showFilter?"":"hidden"}`}
    style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
    >
      
      <div className="relative bg-white   p-8 m-auto w-full md:w-4/5 xl:w-2/5 rounded-lg  overflow-y-auto">
        <div onClick={()=>setShowFilter(false)} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
          <span className=" text-xl text-white pb-1">x</span>
        </div>
        <h1 className="w-full pb-2 text-center">Filter Search</h1>
        <form className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <label>Job Search</label>
              <input type="text" className="border border-dblue rounded-md p-2 outline-none" placeholder="Search Query"/>
            </div>
            <div className="flex gap-2 ">
              <div className="flex flex-col gap-1 w-1/2">
                <label>Job Level</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option className="hover:bg-dblue hover:text-white" >Entry Level</option>
                    <option>Mid-level</option>
                    <option>Senior Level</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
              <div className="flex flex-col gap-1 w-1/2">
                <label>Location</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option>California</option>
                    <option>Mid-level</option>
                    <option>Senior Level</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 ">
              <div className="flex flex-col gap-1 w-1/2">
                <label>Job Duration</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option>full-Time</option>
                    <option>Part-Time</option>
                    <option>Contract</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
              <div className="flex flex-col gap-1 w-1/2">
                <label>Job Type</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option >Remote</option>
                    <option>On-Site</option>
                    <option>Remote</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 ">
              <div className="flex flex-col gap-1 w-1/2">
                <label>Date Posted</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option>Today</option>
                    <option>Mid-level</option>
                    <option>Senior Level</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
              <div className="flex flex-col gap-1 w-1/2">
                <label>Salary Range</label>
                <div className="flex relative rounded-md justify-between">
                  <select className="appearance-none  outline-none w-full  border border-dblue p-2 rounded-md text-sm">
                    <option>$0 - $10k</option>
                    <option>Mid-level</option>
                    <option>Senior Level</option>
                  </select>
                  <span className="absolute right-2 flex items-center top-2 rounded-md bg-dblue p-1 text-white"><BsCaretDown/></span>
                </div>
              </div>
            </div>
            <button className="bg-dblue text-white rounded-md py-2 mt-2">Search</button>
        </form>
      </div>
    </div>
  )
}

export default Search;
