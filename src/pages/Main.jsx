import React from 'react';
import JobsSection from '../components/JobsSection';
import Hero from '../components/Hero';
import Category from '../components/Category';
import state from '../store/state';
import { useSnapshot } from 'valtio';

function Main() {
const snap=useSnapshot(state)

console.log(snap);
  return (
    <div className=''>
      <Hero />
      <JobsSection/>
      {/* <Category /> */}
    </div>
  );
}

export default Main;
