import React from 'react'
import { useParams } from 'react-router-dom';
import jobDetails from '../store/jobDetails';
import JobDetails from '../components/homePageComponents/JobDetails';
import Doc from "../assets/doc-round_svgrepo.com.svg";
import { BsEye, BsThreeDotsVertical } from "react-icons/bs";

const SubmitApplication = () => {

    const jobId=useParams()
  return (
    <div className='flex flex-col md:flex-row column-reverse gap-2 md:gap-4 bg-lgray p-4 '>
        <div className='md:w-1/2 bg-white rounded-md flex flex-col items-center gap-4 p-4 drop-shadow-md'>
            <h1 className='font-bold'>Submit Application</h1>
            <div className='w-full flex flex-col items-center gap-2'>
                <p>Select a resume</p>
                <div className='flex w-80 border border-dblue rounded-md p-2 justify-between items-center'>
                    <div className='flex gap-2 items-center'>
                        <img src={Doc} className='w-8 h-8'/>
                        <div className='flex flex-col justify-center text-sm'>
                            <p>Petr_Xander_resume1.pdf</p>
                            <p>Added 24 August, 2023.</p>
                        </div>
                    </div>
                    <div>
                        <BsThreeDotsVertical/>
                    </div>
                </div>
                <div className='flex w-80 border border-dblue rounded-md p-2 justify-between items-center'>
                    <div className='flex gap-2 items-center'>
                        <img src={Doc} className='w-8 h-8'/>
                        <div className='flex flex-col justify-center text-sm'>
                            <p>Petr_Xander_resume2.pdf</p>
                            <p>Added 29 December, 2023.</p>
                        </div>
                    </div>
                    <div>
                        <BsThreeDotsVertical/>
                    </div>
                </div>
            </div>
            <h1 className='font-bold'>OR</h1>
            <div className='w-full px-10 ' >
                <h1 className='w-full text-center font-bold'>Use New Information</h1>
                <form className='flex flex-col items-center gap-2'>
                    <div className='flex flex-col gap-1 w-full font-bold text-sm' >
                        <label>First Name</label>
                        <input type='text' className='border border-dblue rounded-md p-2 w-full bg-lgray' value="Adekunle"/>
                    </div>
                    <div className='flex flex-col gap-1 w-full font-bold'>
                        <label>Last Name</label>
                        <input type='text' className='border border-dblue rounded-md p-2 w-full bg-lgray' value="Salako"/>
                    </div>
                    <div className='flex flex-col gap-1 w-full font-bold'>
                        <label>Email</label>
                        <input type='email' className='border border-dblue rounded-md p-2 w-full bg-lgray' value="AdekunleSalako@gmail.com"/>
                    </div>
                    <div className='flex flex-col gap-1 w-full font-bold'>
                        <label>Phone Number</label>
                        <input type='text' className='border border-dblue rounded-md p-2 w-full bg-lgray' value="+23470289272"/>
                    </div>
                    <div  className='flex flex-col gap-1 w-full font-bold'>
                        <label>Upload CV / Resume</label>
                        <input type='file' className='border border-dblue rounded-md p-2 w-full bg-lgray'/>
                    </div>
                    <button className='text-white bg-dblue p-2 rounded-md block'>Submit Application</button>
                    <button className='p-2 font-bold'>Cancel</button>
                </form>
            </div>
        </div>
        <div className='md:w-1/2'><JobDetails jobId={jobId.id} hideApply={true}/></div>
    </div>
  )
}



export default SubmitApplication