import React from 'react';
import { FaSearch, FaSearchLocation } from 'react-icons/fa';
import {AiOutlineSearch,AiOutlineSliders} from "react-icons/ai"

function Search() {
  return (
    <section className='w-full  bg-dblue drop-shadow-lg relative z-10 p-4 md:p-8 lg:p-8 rounded-md'>
      <form
        action=''
        className='flex bg-white flex-row  gap-3 lg:w-4/5 mx-auto p-3 rounded-lg'
      >
        <div className='flex items-center w-full  bg-white rounded-md md:p-4 '>
            <label className='text-3xl md:text-5xl text-dblue'> <AiOutlineSliders/> </label>
            <input
              type='text'
              className='lg:p-2 lg:h-10 w-full outline-0  p-1 text-xs lg:text-xl '
              placeholder='Job title, keywords, company, department'
            />
          </div>
          <div className=' border-l-2 border-lgray hidden md:inline'>
            
          </div>
          <div className='flex items-center w-full bg-white rounded-md md:p-4 hidden md:flex'>
            <label
              htmlFor=''
              className='  md:text-2xl text-dblue  '
            >
              {/* <FaSearchLocation /> */}
            </label>
            <input
              type='text'
              className='lg:p-2 lg:h-10 w-full outline-0 p-1 text-xs lg:text-xl'
              placeholder='Location'
            />
          </div>

          <button
            type='submit'
            className='bg-dblue hover:bg-lblue py-2.5 w-40 md:w-80 rounded-md text-sm md:text-md  text-white'
          >
            Find Jobs
          </button>
      </form>
    </section>
  );
}

export default Search;
