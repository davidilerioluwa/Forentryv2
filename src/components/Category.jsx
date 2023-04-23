import React from 'react';
import { FaLaptopCode } from 'react-icons/fa';
import { FcSalesPerformance } from 'react-icons/fc';
import {
  MdOutlineDesignServices,
  MdOutlineProductionQuantityLimits,
  MdOutlineBusiness,
  MdOutlineManageAccounts,
  MdOutlinePersonSearch,
} from 'react-icons/md';

function Category() {
  const categories = [
    {
      category: 'Software Developer',
      svg: FaLaptopCode,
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
  return (
    <section className='p-6 bg-lgray'>
      <h1 className='text-center font-bold mb-4 text-4xl'>Categories</h1>
      <div className='flex flex-col md:flex-row gap-3 justify-center md:flex-wrap'>
        {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <FaLaptopCode className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Software Development</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */}
        {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <FcSalesPerformance className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Sales</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */} {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <MdOutlineBusiness className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Marketing</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */}
        {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <MdOutlineDesignServices className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Design</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */} {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <MdOutlinePersonSearch className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Operations</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */}
        {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <MdOutlineManageAccounts className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Mangements</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */} {/* start */}
        <div className='md:w-[47%] lg:w-[32%]'>
          <div className='flex flex-row items-center gap-4 h-24 border border-dgray bg-white rounded-xl p-4 z-3'>
            <p className='p-4 bg-dgray rounded-full'>
              <MdOutlineProductionQuantityLimits className='text-2xl' />
            </p>
            <div>
              <p className='text-xl font-bold'>Products</p>
              <p className='text-dgray italic'>50 jobs available</p>
            </div>
          </div>
        </div>
        {/* end */}
      </div>
    </section>
  );
}

export default Category;
