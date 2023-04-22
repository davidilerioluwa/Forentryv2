import React from 'react';
import Select from 'react-select';
function PostJob() {
  const jobType = [
    { value: 'freelance', label: 'Freelance' },
    { value: 'fullTime', label: 'Full Time' },
    { value: 'partTime', label: 'Part Time' },
    { value: 'internship', label: 'Internship' },
    { value: 'contract', label: 'Contract' },
  ];
  const gender = [
    { value: '', label: '-' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
  ];
  const qualification = [
    { value: 'associate', label: 'Associate Degree' },
    { value: 'bachelor', label: 'Bachelor Degree' },
    { value: 'certificate', label: 'Certificate' },
    { value: 'diploma', label: 'Diploma' },
  ];
  const size = [
    { value: '-', label: '-' },
    { value: '1-50', label: '1-50' },
    { value: '51-100', label: '50-100' },
    { value: '101-200', label: '101-200' },
    { value: 'above', label: '>200' },
  ];
  return (
    <section className='p-6 bg-lgray text-dgray'>
      <div className='flex h-48 bg-mgray'>
        <h1 className='m-auto text-lblue text-2xl font-bold'> Post a job</h1>
      </div>
      <form action='' className='flex flex-col gap-3'>
        <div className='flex flex-col'>
          <label htmlFor=''>Email</label>
          <input
            type='email'
            className='border-2 rounded-sm p-1 outline-none'
            placeholder='you@yourdomain.com'
          />
        </div>
        <div className='flex flex-col'>
          <label htmlFor=''>Job title</label>
          <input type='text' className='border-2 rounded-sm p-1 outline-none' />
        </div>
        <div className='flex flex-col'>
          <label htmlFor=''>Location</label>
          <input
            type='text'
            className='border-2 rounded-sm p-1 outline-none'
            placeholder='e.g. "Lon Angeles" '
          />
        </div>
        <div className='flex flex-row gap-2 items-center'>
          <label htmlFor=''>Remote Position</label>
          <input type='checkbox' />
        </div>
        <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between'>
          <div className='flex flex-col'>
            <label htmlFor=''>Job type</label>

            <Select
              defaultValue={''}
              onChange={''}
              options={jobType}
              className='border-2 rounded-sm p-1 outline-none'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Job salary</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='input salary'
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor=''>Expericence</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Choose experience year'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Gender</label>
            <Select
              options={gender}
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Choose a gender'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Job Industry</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Choose industry'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Job qualification</label>
            <Select
              options={qualification}
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Choose a job qualification'
            />
          </div>
        </div>

        <div className='flex flex-col'>
          <label htmlFor=''>Description</label>
          <textarea
            name=''
            id=''
            cols='30'
            rows='10'
            className='border-2 rounded-sm p-1 outline-none'
          ></textarea>
        </div>
        <div className='flex flex-col'>
          <label htmlFor=''>Application email/URL</label>
          <input type='text' className='border-2 rounded-sm p-1 outline-none' />
        </div>

        <h1 className='text-xl'>Company Details</h1>
        <div className='flex flex-col'>
          <label htmlFor=''>Company name</label>
          <input
            type='text'
            className='border-2 rounded-sm p-1 outline-none'
            placeholder='Enter the name of the company'
          />
        </div>
        <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between'>
          <div className='flex flex-col'>
            <label htmlFor=''>Website</label>
            <input
              type='url'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='https://'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Tagline</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Briefly describe your company'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Twitter link</label>
            <input
              type='url'
              className='border-2 rounded-sm p-1 outline-none'
              placeholder='Twitter url'
            />
          </div>
        </div>
        <div className='flex flex-col'>
          <label htmlFor=''>Logo</label>
          <input type='file' className='border-2 rounded-sm p-1 outline-none' />
        </div>
        <div className='flex flex-col'>
          <label htmlFor=''>Description</label>
          <textarea
            name=''
            id=''
            cols='30'
            rows='10'
            className='border-2 rounded-sm p-1 outline-none'
          ></textarea>
        </div>
        <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between'>
          <div className='flex flex-col'>
            <label htmlFor=''>Team size</label>
            <Select
              options={size}
              className='border-2 rounded-sm p-1 outline-none w-full'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Category</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='Choose a category'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Location</label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='e.g "Nigeria"'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Phone </label>
            <input
              type='text'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='Phone number'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Facebook</label>
            <input
              type='url'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='Facebook url'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Google</label>
            <input
              type='url'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='Goodle url'
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>LinkedIn</label>
            <input
              type='url'
              className='border-2 rounded-sm p-1 outline-none w-full'
              placeholder='LinkedIn url'
            />
          </div>
        </div>

        <div className='flex flex-col'>
          <label htmlFor=''>Since</label>
          <input type='text' className='border-2 rounded-sm p-1 outline-none' />
        </div>
        <div className='flex flex-row gap-3'>
          <button className='p-2 bg-mgray rounded-md'>Preview</button>
          <button className='p-2 bg-mgray rounded-md'>Save</button>
        </div>
      </form>
    </section>
  );
}

export default PostJob;
