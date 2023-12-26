import React,{useState} from 'react'

const SocialMediaInformation = () => {
    const [LinkedIn,setLinkedIn]=useState("Dyson Outsourcing Limited")
    const [TwitterHandle,setTwitterHandle]=useState("johndoe@gmail.com")
    const [github,setGithub]=useState("johbdoe123")
    const [Instagram,setInstagram]=useState("people's culture since 2015")
  return (
<div className='p-4 border border-dblue bg-white rounded-md flex flex-col gap-2'>
    <div>
        <h3 className='text-dblue text-lg font-bold'>Social Media Information</h3>
        <span>Update Company's Social Media Information</span>
    </div>
    <form className='w-full sm:w-2/3 flex flex-col gap-2'>
        <div className='flex flex-col gap-2 grid sm:grid-cols-2'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>LinkedIn</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={LinkedIn} onChange={(e)=>setLinkedIn(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Twitter Handle</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={TwitterHandle} onChange={(e)=>setTwitterHandle(e.target.value)}/>
            </div>
        </div>
        <div className='flex flex-col gap-2 grid sm:grid-cols-2'>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Github</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5' value={github} onChange={(e)=>setGithub(e.target.value)}/>
            </div>
            <div className='flex flex-col gap-0.5 text-sm'>
                <label className='font-bold'>Instagram</label>
                <input type='text' className='border border-dblue rounded-md sm:border-dgray p-1.5 ' value={Instagram} onChange={(e)=>setInstagram(e.target.value)}/>
            </div>
        </div>
    </form>
</div>
  )
}

export default SocialMediaInformation