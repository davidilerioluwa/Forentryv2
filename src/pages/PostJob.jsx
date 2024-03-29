import React,{useState} from 'react';
import Select from 'react-select';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import state from '../store/state';
import { useSnapshot } from 'valtio';
import { useNavigate } from 'react-router-dom';
import JobPostPreview from '../components/JobPostPreview';


function PostJob({customClasses,removeDropShadow}) {
  const snap=useSnapshot(state)
  const navigate=useNavigate()
 
  const [displayPreview,setDisplayPreview]=useState("hide")
  const [email,setEmail]=useState("")
  const [jobLevel,setJobLevel]=useState("")
  const [jobTitle,setJobTitle]=useState("")
  const [location,setLocation]=useState("")
  const [remotePosition,setRemotePosition]=useState(false)
  const [employmentType, setEmploymentType]=useState("fullTime")
  const [jobDescription,setJobDescription]=useState("")
  const [benefits, setBenefits]=useState({
    medicalInsurance:false,
    visionInsurance:false,
    dentalInsurance:false,
    fourZeroOneK:false,
    lifeInsurance:false,
    none:true,
  })
  const [salary,setSalary]=useState({
    payType:"",
    minimumPay:0,
    maximumpay:0,
    Currency:"usd",
    paymentFrequency:"daily"
  })

  const [companyDetails,setCompanyDetails]=useState({
    companyName:"",
    companyWebsite:"",
    companyTagline:"",
    companyLogo:"",
    companyPhone:""
  })

  const jobForm={
    email: email,
    jobTitle: jobTitle,
    location: location,
    remotePosition: remotePosition,
    employmentType: employmentType,
    jobDescription: jobDescription,
    benefits: benefits,
    salary:salary,
    companyDetails:companyDetails
  }
  console.log(jobForm);

  const [value, setValue] = useState('');

  const jobType = [
    { value: 'freelance', label: 'Freelance' },
    { value: 'fullTime', label: 'Full Time' },
    { value: 'partTime', label: 'Part Time' },
    { value: 'internship', label: 'Internship' },
    { value: 'contract', label: 'Contract' },
  ];
  const JobLevel = [
    { value: 'internship', label: 'Internship' },
    { value: 'junior', label: 'Junior' },
    { value: 'mid-level', label: 'Mid-level' },
    { value: 'senior', label: 'Senior' },
  ];
  const Currency=[
    {value:"USD",label:"USD"},
    {value:"GBP",label:"GBP"},
    {value:"AUD",label:"AUD"},
    {value:"EUR",label:"EUR"},
    {value:"YEN",label:"YEN"},
  ]

  const paymentFrequency=[
    {value:"yearly",label:"Yearly"},
    {value:"monthly",label:"Monthly"},
    {value:"weekly",label:"Weekly"},
    {value:"daily",label:"Daily"},
    {value:"hourly",label:"Hourly"},
  ]

  const openPreview=(e)=>{
      e.preventDefault()
      state.jobPostPreview=jobForm
    //  navigate("/post-job/preview")
    setDisplayPreview("show")
      console.log(snap.jobPostPreview);
  
  }

  return (
    <section className={`bg-lgray md:p-10  w-full text-sm ${customClasses}`}>
      <div className={`${displayPreview==="show"?"":"hidden"} `}>
        <JobPostPreview/>
        <div className='p-10 md:px-16 flex gap-4 md:py-0 bg-white md:bg-vlblue'>
          <button
          className='bg-dblue text-white rounded-md py-5 px-10'
          onClick={()=>setDisplayPreview("hidden")}
          >Edit</button>
          <button
          className='text-dblue border-2 border-dblue rounded-md py-5 px-10'
          // onClick={()=>setDisplayPreview("hidden")}
          >Save</button>
        </div>
      </div>
      
      <div className={`p-6 max-w-4xl m-auto bg-white rounded-md ${removeDropShadow?"":"shadow-2xl"} ${displayPreview==="show"?"hidden":"block"}` }>
        <h1 className='text-2xl w-full  text-cente font-bold '>Job Details</h1>
        
        <form action='' className='flex flex-col gap-3 p-4' onSubmit={(e)=>openPreview(e)}>
          <div className='flex flex-col'>
            <label htmlFor=''>*Job title</label>
            <input 
              type='text' 
              placeholder='job title'
              className='border border-vlblue rounded-md p-2 outline-none'
              onChange={(e)=>setJobTitle(e.target.value)}
              name="jobTitle"
              required
             />
          </div>
          <div className='flex flex-col'>
            <label htmlFor=''>*Location</label>
            <input
              type='text'
              className='border border-vlblue rounded-md p-2 outline-none'
              placeholder='e.g. "Los Angeles" '
              name='location'
              onChange={(e)=>setLocation(e.target.value)}
              required
            />
          </div>
          <div className='flex flex-row gap-2 items-center'>
            <label htmlFor=''>Remote Position</label>
            <input type='checkbox' className='w-6 h-6 outline-4'/>
          </div>
            <div className='flex flex-col w-full '>
              <label htmlFor=''>*Job Level</label>

              <Select
                defaultValue={'internship'}
                name='Job Level'
                onChange={(e)=>{setJobLevel(e.value)}}
                options={JobLevel}
                className=' rounded-md p-2'
                required
              />
            </div>
            <div className='flex flex-col w-full '>
              <label htmlFor=''>*Employment type</label>

              <Select
                defaultValue={'fullTime'}
                name='employmentType'
                onChange={(e)=>{setEmploymentType(e.value)}}
                options={jobType}
                className=' rounded-md p-2 outline-none'
                required
              />
            </div>

          <div className='mb-16 h-fit'>
            <label htmlFor=''>*Job Description</label>
            <ReactQuill theme="snow" name="jobDescription" value={jobDescription} onChange={setJobDescription} style={{height:"300px"}} />
          </div>
          <div>
              <p>Job Benefits (skip if none)</p>
              <div className='w-full flex flex-col sm:flex-row gap-2 justify-between text-sm'>
                  <div className="bg-lgray border border-dblue rounded-md p-2 flex gap-2 items-center w-fit">
                      <span>Medical Insurance</span>
                      <div className='p-0.5 flex border border-dblue rounded-md w-fit' onClick={()=>{setBenefits({...benefits,medicalInsurance:!benefits.medicalInsurance})}}>
                        <span className={`w-6 h-6 rounded-sm p-2 ${benefits.medicalInsurance===true?"bg-dblue":""}`}> </span>
                      </div>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-2 flex gap-2 items-center w-fit">
                      <span>Dental Insurance</span>
                      <div className='p-0.5 flex border border-dblue rounded-md w-fit' onClick={()=>{setBenefits({...benefits,dentalInsurance:!benefits.dentalInsurance})}}>
                        <span className={`w-6 h-6 rounded-sm p-2 ${benefits.dentalInsurance===true?"bg-dblue":""}`}> </span>
                      </div>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-2 flex gap-2 items-center w-fit">
                      <span>Vision Insurance</span>
                      <div className='p-0.5 flex border border-dblue rounded-md w-fit' onClick={()=>{setBenefits({...benefits,visionInsurance:!benefits.visionInsurance})}}>
                        <span className={`w-6 h-6 rounded-sm p-2 ${benefits.visionInsurance===true?"bg-dblue":""}`}> </span>
                      </div>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-2 flex gap-2 items-center w-fit">
                      <span>401K</span>
                      <div className='p-0.5 flex border border-dblue rounded-md w-fit' onClick={()=>{setBenefits({...benefits,fourZeroOneK:!benefits.fourZeroOneK})}}>
                        <span className={`w-6 h-6 rounded-sm p-2 ${benefits.fourZeroOneK===true?"bg-dblue":""}`}> </span>
                      </div>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-2 flex gap-2 items-center w-fit">
                      <span>Life Insurance</span>
                      <div className='p-0.5 flex border border-dblue rounded-md w-fit' onClick={()=>{setBenefits({...benefits,lifeInsurance:!benefits.lifeInsurance})}}>
                        <span className={`w-6 h-6 rounded-sm p-2 ${benefits.lifeInsurance===true?"bg-dblue":""}`}> </span>
                      </div>
                  </div>
              </div>
          </div>

          <div>
            <p className='font-bold'>Salary</p>
            <div className='text-xs md:text-md grid grid-cols-1 xs:grid-cols-2   md:flex justify-start bg-vvlblue p-2 rounded-md gap-4  '>
              <div className='flex flex-col gap-2'>
                <label>Minimum Pay</label>
                <input
                  type='number'
                  placeholder='minimum pay'
                  className='border border-vlblue p-2 rounded-md'
                  onChange={(e)=>{setSalary({...salary,minimumPay:e.target.value})}}
                  required
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label>Maximum Pay</label>
                <input
                  type='number'
                  placeholder='maximum pay'
                  className='border border-vlblue p-2 rounded-md'
                  onChange={(e)=>{setSalary({...salary,maximumPay:e.target.value})}}
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label>Currency</label>
                <Select
                  options={Currency} 
                  onChange={(e)=>{setSalary({...salary,currency:e.value})}}
                  required
                />
              </div>
              <div className='flex flex-col gap-2'>
                <label>Payment Frequency</label>
                <Select
                  onChange={(e)=>{setSalary({...salary,paymentFrequency:e.value})}}
                  options={paymentFrequency} 
                  required
                />
              </div>
            </div>
          </div>
 
          <div className='flex flex-col gap-4 mt-4'>
            <h1 className='text-xl font-bold'>Company Details</h1>
            <div className='flex flex-col'>
              <label htmlFor=''>*Company name</label>
              <input
                type='text'
                className='border border-vlblue rounded-md p-2 outline-none'
                placeholder='Enter the name of the company'
                name="companyName"
                onChange={(e)=>setCompanyDetails({...companyDetails,companyName:e.target.value})}
              />
            </div>
              {/* <div className='flex flex-col'>
                <label htmlFor=''>Website</label>
                <input
                  type='url'
                  className='border border-vlblue rounded-md p-2 outline-none'
                  placeholder='https://'
                  name='website'
                  onChange={(e)=>setCompanyDetails({...companyDetails,companyWebsite:e.target.value})}
                />
              </div> */}
              {/* <div className='flex flex-col'>
                <label htmlFor=''>Tagline</label>
                <input
                  type='text'
                  className='border border-vlblue rounded-md p-2 outline-none'
                  placeholder='Briefly describe your company'
                  name='tagline'
                  onChange={(e)=>setCompanyDetails({...companyDetails,companyTagline:e.target.value})}
                />
              </div> */}
           
            <div className='flex flex-col'>
              <label htmlFor=''>Logo</label>
              <input type='file'
               className='border   border-vlblue rounded-md p-2 outline-none'
               onChange={(e)=>setCompanyDetails({...companyDetails,companyLogo:URL.createObjectURL(e.target.files[0])})}
               />
            </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor=''>Phone </label>
                <input
                  type='number'
                  className='border border-vlblue rounded-md p-2 outline-none w-full '
                  placeholder='Phone number'
                  name='phoneNumber'
                  onChange={(e)=>setCompanyDetails({...companyDetails,companyPhone:e.target.value})}
                />
              </div>
          

          <div className='flex flex-row gap-6'>
           
            <button className='py-2 px-6 bg-dblue text-white rounded-md'>Save</button>
          </div>
        </div>
         
        </form>
        
        
      </div>
      
    </section>
  );
}



export default PostJob;
