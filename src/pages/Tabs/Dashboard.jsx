import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import TopTabs from '../../components/dashboardComponents/TopTabs';
import Completeness from "../../components/dashboardComponents/Completeness"
import Linechart from '../../components/dashboardComponents/Linechart';
import Notifications from '../../components/dashboardComponents/Notifications';
import ProfileVisits from '../../components/dashboardComponents/ProfileVisits';
import state from '../../store/state'
import CurrentJobs from '../../components/dashboardComponents/CurrentJobs';
import ProfileViews from '../../components/dashboardComponents/ProfileViews';
import MatchingProfile from '../../components/dashboardComponents/MatchingProfile';





const Dashboard = () => {
    const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="dashboard"
    return(()=>{state.tab=""})
  },[])

  return (
    <div
     className='grid sm:grid-cols-2 md:grid-cols-12 xl:grid-cols-3 gap-3 p-4 bg-lgray'>
      <div className='md:col-span-7 xl:col-span-2 flex flex-col gap-2'>
       <TopTabs/>
       <div className=' bg-white p-4 rounded-md flex flex-col gap-3'>
        <ProfileVisits/>
        <CurrentJobs/>
      </div>
      </div>
       <div className='bg-white h-full p-3 rounded-md flex flex-col gap-2 md:col-span-5 xl:col-span-1'>
        <Notifications/>
        <Completeness/>
        <ProfileViews/>
        <MatchingProfile/>
          {/* <Linechart/>
          {snap.accountType==="employer" && <LastApplied/>}
          {snap.accountType==="candidate" && <JobsApplied/>} */}
       </div>
       
    </div>
  )
}

export default Dashboard