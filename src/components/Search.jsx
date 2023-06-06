import React from 'react';
import { FaSearch, FaSearchLocation } from 'react-icons/fa';
import Select from 'react-select';

const jobType = [
  { value: 'freelance', label: 'Freelance' },
  { value: 'fullTime', label: 'Full Time' },
  { value: 'partTime', label: 'Part Time' },
  { value: 'internship', label: 'Internship' },
  { value: 'contract', label: 'Contract' },
];
const time = [
  { value: 'All', label: 'All' },
  { value: 'Lasthour', label: 'Last Hour' },
  { value: 'Last24hours', label: 'Last 24 hours' },
  { value: 'Last7days', label: 'Last 7 days' },
  { value: 'Last30days', label: 'Last 30 days' },
];
function Search() {
  return (
    <section className='w-full  bg-white drop-shadow-lg relative z-10'>
      <form
        action=''
        className='flex flex-col md:flex-row w-full gap-3 lg:gap-12 p-8 w-4/5 mx-auto'
      >
        <div className='flex items-center w-full  bg-white rounded-md p-2 border-2 border-dblue'>
            <label
              htmlFor=''
              className=' text-2xl text-dblue'
            >
              <FaSearch />
            </label>
            <input
              type='text'
              className='lg:p-2 lg:h-16 w-full outline-0  p-1 lg:text-xl  placeholder:text-dblue'
              placeholder='Job title, keywords, company, department'
            />
          </div>
          <div className='flex items-center w-full bg-white rounded-md p-2 border-2 border-dblue'>
            <label
              htmlFor=''
              className='  text-2xl text-dblue  '
            >
              <FaSearchLocation />
            </label>
            <input
              type='text'
              className='lg:p-2 lg:h-16 w-full outline-0 p-1 lg:text-xl placeholder:text-dblue '
              placeholder='Location'
            />
          </div>

          <button
            type='submit'
            className='bg-dblue hover:bg-lblue py-2.5 lg:h-20 w-full rounded-md lg:text-2xl text-white'
          >
            Find Jobs
          </button>
      </form>
      {/* <div className='flex flex-col items-center justify-center  md:flex-row gap-2 relative z-50'>
        <Select
          placeholder='Job type'
          defaultValue={''}
          onChange={''}
          options={jobType}
          styles={{
            control: (baseStyles, state) => ({
              ...baseStyles,
              borderColor: "#2291eb",
            }),
          }}
          className='w-full md:w-96'
        />{' '}
        <Select
          placeholder='All'
          defaultValue={''}
          onChange={''}
          options={time}
          styles={{
            control: (baseStyles, state) => ({
              ...baseStyles,
              borderColor: "#2291eb",
            }),
          }}
          className='w-full md:w-96'
        />
      </div> */}
    </section>
  );
}

export default Search;
