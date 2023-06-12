import React from 'react';
import Select from 'react-select';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useState } from 'react';
import { useEffect } from 'react';

function PostJob() {

 
  const [jobDescription,setJobDescription]=useState("")

  const [form,setForm]=useState({})

  useEffect(()=>{
    setForm({...form,jobDescription:jobDescription})
  },[jobDescription])

const setFormFunction=(e,reactSelectName)=>{

    // first checks if the event is made by react select because the react select information format is diifferent
    if(reactSelectName){
      console.log(reactSelectName);
        const name=reactSelectName.name
        const value=e.value
        setForm({...form,[name]:value,jobDescription:jobDescription})
    }else{
      const {name,value}=e.target
      setForm({...form,[name]:value,jobDescription:jobDescription})
    }
    
    console.log(e);
}
console.log(form);

  const jobType = [
    { value: 'freelance', label: 'Freelance' },
    { value: 'fullTime', label: 'Full Time' },
    { value: 'partTime', label: 'Part Time' },
    { value: 'internship', label: 'Internship' },
    { value: 'contract', label: 'Contract' },
  ];
  const experience = [
    { value: '', label: '-' },
    { value: 'internship', label: 'Internship' },
    { value: 'junior', label: 'Junior' },
    { value: 'midLevel', label: 'Mid-Level' },
    { value: 'senior', label: 'Senior' },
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
    <section className='bg-vlblue md:p-10'>
      
      <div className='p-6 max-w-4xl m-auto bg-white rounded-md'>
        <h1 className='text-2xl w-full text-cente font-bold '>Job Details</h1>
        <form action='' className='flex flex-col gap-3 p-4'>
          
          <div className='flex flex-col'>
            <label htmlFor=''>Email</label>
            <input
              type='email'
              className='border border-lgray rounded-md p-2 outline-none'
              placeholder='you@yourdomain.com'
              name="email"
              onChange={(e)=>setFormFunction(e)}
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Job title</label>
            <input 
              type='text' 
              className='border border-lgray rounded-md p-2 outline-none'
              onChange={(e)=>setFormFunction(e)}
              name="jobTitle"
             />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Location</label>
            <input
              type='text'
              className='border border-lgray rounded-md p-2 outline-none'
              placeholder='e.g. "Los Angeles" '
              name='location'
              onChange={(e)=>setFormFunction(e)}
            />
          </div>
          <div className='flex flex-row gap-2 items-center'>
            <label htmlFor=''>Remote Position</label>
            <input type='checkbox' />
          </div>
          <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between items-center '>
            <div className='flex flex-col w-full sm:w-60'>
              <label htmlFor=''>Job type</label>

              <Select
                defaultValue={''}
                name='jobType'
                onChange={(e,name)=>{setFormFunction(e,name)}}
                options={jobType}
                className=' rounded-md p-2 outline-none'
              />
            </div>
            <div className='flex flex-col  w-full sm:w-60'>
              <label htmlFor=''>Job salary</label>
              <Select
                name='jobSalary'
                options={experience}
                className='rounded-md p-2 outline-none'
                placeholder='choose Experience'
                onChange={(e,name)=>{setFormFunction(e,name)}}
              />
            </div>

            <div className='flex flex-col  w-full sm:w-60'>
              <label htmlFor=''>Expericence</label>
              <Select
                options={experience}
                className='rounded-md p-2 outline-none'
                placeholder='choose Experience'
                name="experience"
                onChange={(e,name)=>{setFormFunction(e,name)}}
              />
            </div>
            <div className='flex flex-col  w-full sm:w-60'>
              <label htmlFor=''>Job Industry</label>
              <Select
                options={experience}
                name='jobIndustry'
                className='rounded-md p-2 outline-none h-16 truncate'
                placeholder='choose Experience'
                onChange={(e,name)=>{setFormFunction(e,name)}}
              />
            </div>
          </div>

          <div className='flex flex-col gap-3'>
            <label htmlFor=''>Job Description</label>
            <ReactQuill theme="snow" name="jobDescription" value={jobDescription} onChange={setJobDescription} />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>Application email/URL</label>
            <input type='text' 
            className='border border-lgray rounded-md p-2 outline-none' 
            name="applicationUrl"
            onChange={(e)=>setFormFunction(e)}
            />
          </div>
          <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-bold'>Company Details</h1>
            <div className='flex flex-col'>
              <label htmlFor=''>Company name</label>
              <input
                type='text'
                className='border border-lgray rounded-md p-2 outline-none'
                placeholder='Enter the name of the company'
                name="companyName"
                onChange={(e)=>setFormFunction(e)}
              />
            </div>
            <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between'>
              <div className='flex flex-col'>
                <label htmlFor=''>Website</label>
                <input
                  type='url'
                  className='border border-lgray rounded-md p-2 outline-none'
                  placeholder='https://'
                  name='website'
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              <div className='flex flex-col'>
                <label htmlFor=''>Tagline</label>
                <input
                  type='text'
                  className='border border-lgray rounded-md p-2 outline-none'
                  placeholder='Briefly describe your company'
                  name='tagline'
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              {/* <div className='flex flex-col'>
                <label htmlFor=''>Twitter link</label>
                <input
                  type='url'
                  className='border border-lgray rounded-md p-2 outline-none'
                  placeholder='Twitter url'
                />
              </div> */}
            </div>
            <div className='flex flex-col'>
              <label htmlFor=''>Logo</label>
              <input type='file' className='border   border-lgray rounded-md p-2 outline-none' />
            </div>
            <div className='flex flex-col sm:flex-row gap-2 flex-wrap sm:justify-between'>
              <div className='flex flex-col'>
                <label htmlFor=''>Team size</label>
                <Select
                  options={size}
                  className=' rounded-md p-2 outline-none w-full'
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>Category</label>
                <input
                  type='text'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='Choose a category'
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>Location</label>
                <input
                  type='text'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='e.g "Nigeria"'
                  name="location"
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>Phone </label>
                <input
                  type='text'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='Phone number'
                  name='phoneNumber'
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>Facebook</label>
                <input
                  type='url'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='Facebook url'
                  name='facebook'
                  onChange={(e)=>setFormFunction(e)}
                />
              </div>
              {/* <div className='flex flex-col gap-2'>
                <label htmlFor=''>Google</label>
                <input
                  type='url'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='Goodle url'
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>LinkedIn</label>
                <input
                  type='url'
                  className='border border-lgray rounded-md p-2 outline-none w-full'
                  placeholder='LinkedIn url'
                />
              </div> */}
          </div>

          <div className='flex flex-row gap-6'>
            <button className='p-2 border border-dblue text-dblue rounded-md'>Preview</button>
            <button className='py-2 px-6 bg-dblue text-white rounded-md'>Save</button>
          </div>
        </div>
         
        </form>
      </div>
    </section>
  );
}

export default PostJob;
