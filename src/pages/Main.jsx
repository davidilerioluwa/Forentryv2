import React from 'react';
import JobsSection from '../components/JobsSection';
import Hero from '../components/Hero';
import Category from '../components/Category';
function Main() {
  return (
    <div className='bg-vlblue'>
      <Hero />
      <JobsSection/>
      {/* <Category /> */}
    </div>
  );
}

export default Main;
