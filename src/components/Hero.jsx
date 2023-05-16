import React, { useEffect } from 'react';
import { FaSearch, FaSearchLocation } from 'react-icons/fa';
import Slider from 'react-slick';
export default function Hero() {
  // const url = ' http://api.geonames.org/countryInfo?username=demo';
  const url = 'https://harvest.greenhouse.io/v1/jobs/%7Bjob_id%7D/openings';
  const categories = [
    {
      category: 'Software Developer',
    },
    {
      category: 'sales',
      // svg: sale
    },
    {
      category: 'operations',
      // svg: operations
    },
    {
      category: 'designer',
      // svg: design
    },
    {
      category: 'product',
      // svg: product
    },
    {
      category: 'marketing',
      // svg: marketing
    },
    {
      category: 'management',
      // svg: marketing
    },
  ];
  // console.log(categories.category);
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  // useEffect(() => {
  //   const countries = async () => {
  //     try {
  //       const response = await fetch(url);
  //       // console.log(response);
  //       const data = await response.json();
  //       console.log(data);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   countries();
  // });
  return (
    // <main className="bg-[url('/images/hero.jpg')] bg-cover bg-no-repeat bg h-[500px] p-12 flex w-full">
    <main className='bg-lgray h-[720px] p-8 flex w-full'>
      <div className='flex flex-col gap-12 text-lblue opacity-100 z-2 text-black m-auto'>
        <div className='text-left '>
          <h1 className='text-3xl font-bold'>
            Bringing you the platform to search for entry level jobs and
            internships
          </h1>
          <p className='text-dgray text-2xl'>
            Search entry Jobs in your niche in tech
          </p>
        </div>
        <form
          action=''
          className='flex flex-col md:flex-row w-full  gap-6 w-4/5 mx-auto'
        >
          <div className='flex items-center w-full bg-white rounded-md p-2'>
            <label
              htmlFor=''
              className='w-2/12 sm:w-1/12 md:w-1/6 p-2 text-2xl text-dgray'
            >
              <FaSearch />
            </label>
            <input
              type='text'
              className='h-16 w-full outline-0 p-1 text-xl text-black'
              placeholder='Job title, keywords, company, department'
            />
          </div>
          <div className='flex items-center w-full bg-white rounded-md p-2'>
            <label
              htmlFor=''
              className='w-2/12 md:w-1/6 p-2 text-2xl text-dgray  '
            >
              <FaSearchLocation />
            </label>
            <input
              type='text'
              className='h-16 w-full outline-0 p-1 text-xl text-black '
              placeholder='Location'
            />
          </div>

          <button
            type='submit'
            className='bg-dblue hover:bg-lblue h-20 w-full rounded-md text-2xl text-white'
          >
            Find Jobs
          </button>
        </form>
        {/* <Slider {...settings}>{categories.category}</Slider> */}
      </div>
    </main>
  );
}
