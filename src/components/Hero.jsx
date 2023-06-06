import React, { useEffect } from 'react';
import { FaSearch, FaSearchLocation } from 'react-icons/fa';
import Slider from 'react-slick';
import Search from './Search';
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
    <main className=' flex w-full bg-white drop-shadow-lg border-white border-b'>
      <div className='flex flex-col w-full text-dblue  opacity-100 z-2 m-auto'>
        <div className='text-center lg:w-2/3 m-auto'>
          <h1 className=' text-xl xl:text-3xl font-bold mt-6 mb-0'>
            Bringing you the platform to search for entry level jobs and
            Internships
          </h1>
        </div>
        <Search/>
        <Slider {...settings}>{categories.category}</Slider>
      </div>
    </main>
  );
}
