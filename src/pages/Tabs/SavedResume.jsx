import React,{useEffect} from 'react'
import ViewResumeCard from '../../components/SavedResumeComponents/ViewResumeCard'
import { useSnapshot } from 'valtio'
import state from '../../store/state'
import { CiSearch } from "react-icons/ci";

const SavedResume = () => {
  const snap=useSnapshot(state)
    useEffect(()=>{
        state.tab="savedResume"
        return(()=>{state.tab=""})
      },[])
  return (
    <div className=' md:p-4'>
        <div className='drop-shadow-xl bg-white rounded-md '>
           <div className='p-4 gap-20 py-4 flex'>
              <div>
              <h2 className='md:text-2xl font-bold text-dblue'>Saved Resumes</h2>
              <span className='md:text-lg'>You have 6 resumes saved</span>
              </div>
              <form className='flex gap-14 border border-dblue rounded-md p-2'>
                <div className='flex gap-2'>
                <CiSearch className='text-2xl my-auto'/>
                <input 
                type="text" 
                placeholder='search resume with applicant name'
                className='w-80'/></div>
                <button className='bg-dblue text-white h-12 px-6 rounded-md'>search</button>
              </form>
          </div>
          <div className='p-4 rounded-md flex flex-wrap md:grid grid-cols-2 gap-4'>
            <ViewResumeCard name="Adekunle Salako" role="Frontend Developer" address="Johannesburg, SA" />
            <ViewResumeCard name="Jennifer Xian Li" role="Frontend Developer" address="Hong Kong, CH"/>
            <ViewResumeCard name="Muyi Luyi" role="Frontend Developer" address="Johannesburg, SA"/>
            <ViewResumeCard name="Mubarakah Williams" role="Frontend Developer" address="Hong Kong, CH"/>
            <ViewResumeCard name="Michaela Idowu" role="Frontend Developer" address="Hong Kong, CH"/>
            <ViewResumeCard name="Adekunle Salako" role="Frontend Developer" address="Johannesburg, SA"/>
          </div>
       </div>
    </div>
  )
}

export default SavedResume