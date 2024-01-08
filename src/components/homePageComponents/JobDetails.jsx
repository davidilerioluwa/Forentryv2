import React from 'react'
import jobDetails from "../../store/jobDetails"
import { BiCurrentLocation,BiBriefcase,BiMoney } from 'react-icons/bi'
import ReactQuill from 'react-quill'
import { useNavigate } from 'react-router-dom'

const JobDetails = ({jobId,id,jobPreviewDetails,hideTopbar,hideApply}) => {
    const Navigate=useNavigate();

   function detailsFunction(){
        if(jobId){
            return jobDetails.find((job)=> job.jobId===jobId)
        }else{
           
            return jobPreviewDetails
        }
    }
   
    const details=detailsFunction()
  return (
    <div 
    className={` h-fit bg-white rounded-md ${(id || jobPreviewDetails || hideApply) ?"":"hidden"} border-lgray md:block sticky top-16 drop-shadow-lg `}>
        {details && <div>
            <div className={`bosrder-b-2 rounded-md border-lgray bg-white  p-4 drop-shadow-xl ${hideTopbar?"hidden":""}`} >
                <div className='flex gap-2 items-center mb-3'>
                    <img className='w-16 h-16 rounded-full object-cover border border-vlblue' src={details.companyDetails.companyLogo}/>
                    <h2 className='text-2xl font-bold'>{details.jobTitle}</h2>
                </div>
                <div className='flex w-full justify-between px-3 items-center'>
                    <div>
                      {details.companyDetails.companyName &&   <p className={`flex items-center gap-2 text-dgray  `}><BiBriefcase/> <span>{details.companyDetails.companyName}</span> </p>}
                        <p className='flex items-center gap-2 text-dgray'> <BiCurrentLocation/> <span>{details.location}</span></p>
                        <p className='flex items-center gap-2 text-dgray'> <BiMoney/> ${details.salary.minimumPay}-${details.salary.maximumPay}</p>
                    </div>
                    <button className={`text-white bg-dblue h-fit  py-3 px-2 md:px-5 rounded-md text-lg ${hideApply?"hidden":""}`}   onClick={()=>Navigate(`/submitApplication/${jobId}`)}>Apply Now</button>
                </div>
            </div>
            <div 
            
            className='md:overflow-y-auto p-5 md:h-[360px]'
            >
               <div>
                    <h2 className='font-bold text-xl'>Job Description</h2>
                    <div className='p-2'>
                        <ReactQuill
                            value={details.jobDescription}
                            readOnly={true}
                            theme={"bubble"}
                            />
                    </div>
                    
               </div>
               <div>
                    <h2 className='font-bold'>Job Details</h2>
                    <div className='p-4'>
                        
                        <p> <span className='font-bold text-sm'> Contract type :</span> {details.employmentType}</p>
                        <p><span className='font-bold text-sm'> Salary range :</span>   ${details.salary.minimumPay}-${details.salary.maximumPay}</p>
                        {/* this shows up whenever benefits none is set to false(this means that the benefits is not none) */}
                        {!details.benefits.none && <p>
                                
                        </p>}
                    </div>
               </div>
            </div>
            
        </div>}
    </div>
  )
}

export default JobDetails