import React, { useEffect } from 'react';

export default function Hero() {
  // const url = ' http://api.geonames.org/countryInfo?username=demo';
  const url = 'https://harvest.greenhouse.io/v1/jobs/%7Bjob_id%7D/openings';

  useEffect(() => {
    const countries = async () => {
      try {
        const response = await fetch(url);
        // console.log(response);
        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.log(error);
      }
    };
    countries();
  });
  return (
    <main className="bg-[url('/images/hero.jpg')] bg-cover bg-no-repeat bg h-[500px] p-12 flex w-full">
      <div className='flex flex-col gap-16 text-lblue opacity-100 z-2 text-yellow m-auto'>
        <div className='text-center '>
          <h1 className='text-2xl font-bold'>
            Bringing you the platform to search for entry level jobs and
            internships
          </h1>
          <p>Search entry Jobs in your niche in tech</p>
        </div>
        <form
          action=''
          className='flex flex-col md:flex-row  gap-3 w-4/5 mx-auto'
        >
          <input
            type='text'
            className='h-8 w-full border-2 border-dblue outline-0 p-2'
            placeholder='Departments'
          />
          <input
            type='text'
            className='h-8 w-full border-2 border-dblue outline-0 p-2'
            placeholder='Location'
          />
          <button type='submit' className='bg-dblue h-8 w-full'>
            Search
          </button>
        </form>
      </div>
    </main>
  );
}
