import React from 'react'
import jobDetails from "../../store/jobDetails"
import { BiCurrentLocation,BiBriefcase,BiMoney } from 'react-icons/bi'

const JobDetails = ({jobId,id,jobPreviewDetails}) => {

   function detailsFunction(){
        if(jobId){
            return jobDetails.find((job)=> job.jobId===jobId)
        }else{
           
            return jobPreviewDetails
        }
    }
   
    const details=detailsFunction()
    // console.log(details);
  return (
    <div 
    className={` h-fit bg-white rounded-md ${(id || jobPreviewDetails) ?"":"hidden"} border-lgray md:block sticky top-24 drop-shadow-lg `}>
        {details && <div>
            <div className='bosrder-b-2 border-lgray bg-white  p-8 drop-shadow-xl'>
                <div className='flex gap-2 items-center mb-3'>
                    <img className='w-16 h-16 rounded-full object-cover border border-vlblue' src={details.icon}/>
                    <h2 className='text-2xl font-bold'>{details.jobTitle}</h2>
                </div>
                <div className='flex w-full justify-between px-3 items-center'>
                    <div>
                      {details.companyDetails.companyName &&   <p className={`flex items-center gap-2 text-dgray  `}><BiBriefcase/> <span>{details.companyDetails.companyName}</span> </p>}
                        <p className='flex items-center gap-2 text-dgray'> <BiCurrentLocation/> <span>{details.location}</span></p>
                        <p className='flex items-center gap-2 text-dgray'> <BiMoney/> ${details.salary}</p>
                    </div>
                    <button className='text-white bg-dblue h-fit  py-3 px-2 md:px-5 rounded-md text-lg'>Apply Now</button>
                </div>
            </div>
            <div 
            
            className='md:overflow-y-auto p-5 md:h-[450px]'
            >
               <div>
                    <h2 className='font-bold text-xl'>Job Description</h2>
                    <p className='p-3'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quas, porro dolorem. Necessitatibus qui saepe eum minima placeat beatae magni quidem ipsa, quibusdam animi ad neque odio quam inventore sunt! Tenetur voluptas maiores praesentium velit molestias corporis, consequuntur voluptatum perspiciatis aspernatur cumque nemo quae, corrupti minima deleniti nostrum? Blanditiis rem alias eius provident sapiente quo ipsum, ex optio aspernatur, dolorem magnam consequatur velit iste iusto dolore, omnis doloribus asperiores sequi amet veniam delectus praesentium! Quasi necessitatibus veritatis officiis repellat eos! Eos ex, eveniet illum corporis nostrum quibusdam voluptate. Aspernatur error, delectus quod atque doloribus sapiente ad enim eum nihil illum id doloremque, quisquam quidem fuga fugit cupiditate. Hic, maxime natus blanditiis perspiciatis distinctio quos consequuntur laboriosam? Ab perspiciatis enim atque ipsum molestias magni saepe dignissimos dolorum voluptates. Animi assumenda, ipsam nam dolorem placeat laborum enim culpa, dolorum eaque facilis ullam rerum veniam nulla sed expedita quod, perspiciatis quibusdam accusamus suscipit quidem porro consequuntur ex. Sed molestias sunt repudiandae, quasi impedit repellendus doloremque libero minima quod tenetur, perspiciatis perferendis debitis suscipit nisi, eaque reiciendis hic ipsam necessitatibus consequatur nobis accusamus. Dicta iure unde ducimus soluta voluptate, vitae qui laudantium! Assumenda, itaque beatae sed dolor quas perspiciatis qui, voluptas dolores consequatur sapiente magnam.
                    </p>
               </div>
            </div>
            
        </div>}
    </div>
  )
}

export default JobDetails