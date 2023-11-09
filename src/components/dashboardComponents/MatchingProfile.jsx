import React from 'react'

const MatchingProfile = () => {
  return (
    <div className='text-xs'>
        <h3 className='pb-2 font-bold'>Matching Profiles for posted Jobs</h3>
        <div className='flex flex-col gap-2'> 
            <div className='flex flex-col gap-1 p-2 bg-white drop-shadow-md md:bg-lgray rounded-md cursor-pointer'>
                <div className='flex justify-between  items-center'>
                        <div className='flex gap-2 items-center'>
                        <img className=' rounded-full w-8 h-8' src="/images/person1.jpg"/>
                                <div className='flex flex-col'>
                                    <span>Petr Naskovich</span>
                                    <span className='text-xs text-dgray'>Senior Front End Developer</span>
                                </div>
                        </div>
                        <div className='text-dblue p-1 bg-lblue rounded-md cursor-pointer'>See details</div>
                </div>
                <div className='text-xs text-dblue'>
                    Matched for senior front end developer
                </div>
            </div>
            <div className='flex flex-col gap-1 p-2 bg-white drop-shadow-md md:bg-lgray rounded-md cursor-pointer'>
                <div className='flex justify-between  items-center'>
                        <div className='flex gap-2 items-center'>
                                <img className=' rounded-full w-8 h-8' src="/images/person1.jpg"/>
                                <div className='flex flex-col'>
                                    <span>Petr Naskovich</span>
                                    <span className='text-xs text-dgray'>Senior Front End Developer</span>
                                </div>
                        </div>
                        <div className='text-dblue p-1 bg-lblue rounded-md cursor-pointer'>See details</div>
                </div>
                <div className='text-xs text-dblue'>
                    Matched for senior front end developer
                </div>
            </div>
        </div>
    </div>
  )
}

export default MatchingProfile