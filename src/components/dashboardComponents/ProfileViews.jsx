import React from 'react'

const ProfileViews = () => {
  return (
    <div className='text-xs'>
        <span className='flex justify-between'>
            <h3 className='font-bold'>Who Viewed Your Profile Today</h3>
            <span className='text-dblue'>See all</span>
        </span>
        <div className=''>
            <h3 className='font-bold py-2'>Today</h3>
            <div className='flex flex-col gap-2'>
                <div className='flex justify-between p-2 bg-white drop-shadow-md md:bg-lgray items-center rounded-md cursor-pointer'>
                    <div className='flex gap-2 items-center'>
                        <img className=' rounded-full w-8 h-8' src="/images/person1.jpg"/>
                            <div className='flex flex-col'>
                                <span>Petr Naskovich</span>
                                <span className='text-xs text-dgray'>Senior Front End Developer</span>
                            </div>
                    </div>
                    <div className='text-dblue p-1 bg-lblue rounded-md'>See details</div>
                </div>
                <div className='flex justify-between p-2 bg-white drop-shadow-md md:bg-lgray items-center rounded-md cursor-pointer'>
                    <div className='flex gap-2 items-center'>
                    <img className=' rounded-full w-8 h-8' src="/images/person1.jpg"/>
                            <div className='flex flex-col'>
                                <span>Petr Naskovich</span>
                                <span className='text-xs text-dgray'>Senior Front End Developer</span>
                            </div>
                    </div>
                    <div className='text-dblue p-1 bg-lblue rounded-md'>See details</div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProfileViews