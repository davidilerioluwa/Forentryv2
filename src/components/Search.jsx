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
    <section className='w-full p-8'>
      <form
        action=''
        className='flex flex-col md:flex-row w-full  gap-12 p-8 w-4/5 mx-auto'
      >
        <div className='flex items-center w-full bg-white rounded-md p-2 border-1 border-dblue shadow-md'>
          <label
            htmlFor=''
            className='w-2/12 sm:w-1/12 md:w-1/6 p-2 text-2xl text-dgray'
          >
            <FaSearch />
          </label>
          <input
            type='text'
            className='lg:h-16 w-full outline-0 p-1 text-xl text-dgray '
            placeholder='Job title, keywords, company, department'
          />
        </div>
        <div className='flex items-center w-full bg-white rounded-md p-2 border-1 border-dblue shadow-md'>
          <label
            htmlFor=''
            className='w-2/12 sm:w-1/12 md:w-1/6 p-2 text-2xl text-dgray  '
          >
            <FaSearchLocation />
          </label>
          <input
            type='text'
            className='lg:h-16 w-full outline-0 p-1 text-xl text-dgray '
            placeholder='Location'
          />
        </div>

        <button
          type='submit'
          className='bg-dblue hover:bg-lblue  py-2 lg:py-4 w-full md:w-96 rounded-md text-2xl text-white'
        >
          Find Jobs
        </button>
      </form>
      <div className='flex flex-col items-center justify-center  md:flex-row gap-2 '>
        <Select
          placeholder='Job type'
          defaultValue={''}
          onChange={''}
          options={jobType}
          className='w-full md:w-96'
        />{' '}
        <Select
          placeholder='All'
          defaultValue={''}
          onChange={''}
          options={time}
          className='w-full md:w-96'
        />
      </div>
    </section>
  );
}

export default Search;
