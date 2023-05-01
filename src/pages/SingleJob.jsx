import React from 'react';
import { AiOutlineFieldTime } from 'react-icons/ai';
import { GrLocation } from 'react-icons/gr';
import { MdOutlineWorkOutline } from 'react-icons/md';
import { GiMoneyStack } from 'react-icons/gi';

function SingleJob() {
  return (
    <main className='w-full'>
      <div className='flex flex-col'>
        {/* Hero */}
        <section className='flex flex-col p-8 h-[640px] justify-center items-center gap-6 bg-lgray'>
          <img src='../images/hero.jpg' className='h-32 w-32' alt='' />
          <h1 className='font-bold text-3xl'>Senior Full stack Engineer</h1>
          <div className='flex flex-row gap-6 text-dgray flex-wrap'>
            <div className='flex items-center justify-center gap-3'>
              <MdOutlineWorkOutline /> <p>Netflix</p>
            </div>
            <div className='flex items-center justify-center gap-3'>
              <GrLocation />
              <p>London, UK</p>
            </div>
            <div className='flex items-center justify-center gap-3'>
              <AiOutlineFieldTime />
              <p>1 hour ago</p>
            </div>
            <div className='flex items-center justify-center gap-3'>
              <GiMoneyStack />
              <p>$20,000</p>
            </div>
          </div>
          <div className='flex flex-row gap-4'>
            <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
              Full time
            </p>
            <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
              Private
            </p>
            <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
              Urgent
            </p>
          </div>
          <button className='bg-dblue py-3 px-6 text-2xl rounded-md text-white hover:bg-lblue'>
            Apply For Job
          </button>
        </section>
        {/* End of Hero */}
        <section className='p-8 m-auto md:w-2/3'>
          <h1 className='text-2xl font-bold my-4'>Job Descripton</h1>
          <p className='text-lg text-dgray'>
            As a Product Designer, you will work within a Product Delivery Team
            fused with UX, engineering, product and data talent. You will help
            the team design beautiful interfaces that solve business challenges
            for our clients. We work with a number of Tier 1 banks on building
            web-based applications for AML, KYC and Sanctions List management
            workflows. This role is ideal if you are looking to segue your
            career into the FinTech or Big Data arenas.
          </p>
          <h1 className='text-2xl font-bold my-4'>Responsibilites</h1>
          <ul className='text-lg text-dgray'>
            <li className='my-3 ml-4'>
              Be involved in every step of the product design cycle from
              discovery to developer handoff and user acceptance testing.
            </li>{' '}
            <li className='my-3 ml-4'>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Dignissimos, adipisci! Nobis consequuntur cupiditate sed a nostrum
              ut, odio, quidem est magnam quos, ratione ipsam porro.
            </li>{' '}
            <li className='my-3 ml-4'>
              Be involved in every step of the product design cycle from
              discovery to developer handoff and user acceptance testing.
            </li>
          </ul>

          <h1 className='text-2xl font-bold my-4'>Required Experience</h1>
          <ul className='text-lg text-dgray'>
            <li className='my-3 ml-4'>
              You have experience using Sketch and InVision or Framer X
            </li>{' '}
            <li className='my-3 ml-4'>
              You have some previous experience working in an agile environment
              – Think two-week sprints.
            </li>
          </ul>
        </section>
        <div className='px-8 md:m-auto md:w-2/3'>
          <h1 className='text-xl font-bold'>Share this job</h1>
          <div className='flex gap-3 my-3 text-lgray'>
            <button className='py-2 px-4 bg-lblue rounded-xl'>Facebook</button>
            <button className='py-2 px-4 bg-dgray rounded-xl'>Twitter</button>
            <button className='py-2 px-4 bg-dblue rounded-xl'>Linkedin</button>
          </div>
        </div>
        <section className='p-8 md:m-auto md:w-2/3'>
          <h1 className='text-2xl font-bold'>Related jobs</h1>
          <p className='mb-4'>500 jobs live -- 26 added today.</p>
          <div className='flex flex-col gap-3 justify-center '>
            {/* start */}
            <div className='lg:w-[100%]'>
              <div className='flex flex-col gap-4 border border-dgray bg-white rounded-xl p-4 z-3'>
                <div className='flex flex-row gap-4'>
                  <img
                    src='../images/hero.jpg'
                    alt=''
                    className='h-16 w-16 rounded-md'
                  />

                  <div className='flex flex-col gap-6'>
                    <h1 className='text-xl font-bold'>Frontend Developer</h1>
                    <div className='flex flex-row gap-6 text-dgray'>
                      <div className='flex items-center justify-center gap-3'>
                        <MdOutlineWorkOutline /> <p>Netflix</p>
                      </div>
                      <div className='flex items-center justify-center gap-3'>
                        <GrLocation />
                        <p>London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-row gap-4'>
                  <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
                    Full time
                  </p>
                  <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
                    Private
                  </p>
                  <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
                    Urgent
                  </p>
                </div>
              </div>
            </div>
            {/* end */} {/* start */}
            <div className='lg:w-[100%]'>
              <div className='flex flex-col gap-4 border border-dgray bg-white rounded-xl p-4 z-3'>
                <div className='flex flex-row gap-4'>
                  <img
                    src='../images/hero.jpg'
                    alt=''
                    className='h-16 w-16 rounded-md'
                  />

                  <div className='flex flex-col gap-6'>
                    <h1 className='text-xl font-bold'>Frontend Developer</h1>
                    <div className='flex flex-row gap-6 text-dgray'>
                      <div className='flex items-center justify-center gap-3'>
                        <MdOutlineWorkOutline /> <p>Netflix</p>
                      </div>
                      <div className='flex items-center justify-center gap-3'>
                        <GrLocation />
                        <p>London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-row gap-4'>
                  <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
                    Full time
                  </p>
                  <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
                    Private
                  </p>
                  <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
                    Urgent
                  </p>
                </div>
              </div>
            </div>
            {/* end */} {/* start */}
            <div className='lg:w-[100%]'>
              <div className='flex flex-col gap-4 border border-dgray bg-white rounded-xl p-4 z-3'>
                <div className='flex flex-row gap-4'>
                  <img
                    src='../images/hero.jpg'
                    alt=''
                    className='h-16 w-16 rounded-md'
                  />

                  <div className='flex flex-col gap-6'>
                    <h1 className='text-xl font-bold'>Frontend Developer</h1>
                    <div className='flex flex-row gap-6 text-dgray'>
                      <div className='flex items-center justify-center gap-3'>
                        <MdOutlineWorkOutline /> <p>Netflix</p>
                      </div>
                      <div className='flex items-center justify-center gap-3'>
                        <GrLocation />
                        <p>London, UK</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex flex-row gap-4'>
                  <p className='bg-dgray rounded-full py-1 px-4 w-24 text-lgray text-center'>
                    Full time
                  </p>
                  <p className='bg-dblue rounded-full py-1 px-4 w-24 text-dgray text-center'>
                    Private
                  </p>
                  <p className='bg-yellow rounded-full py-1 px-4  w-24 text-white text-center'>
                    Urgent
                  </p>
                </div>
              </div>
            </div>
            {/* end */}
          </div>
        </section>
      </div>
    </main>
  );
}

export default SingleJob;
