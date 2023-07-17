import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import TopTabs from '../../components/dashboardComponents/TopTabs';
import Linechart from '../../components/dashboardComponents/Linechart';
import Notifications from '../../components/dashboardComponents/Notifications';
import JobsApplied from '../../components/dashboardComponents/JobsApplied';
import state from '../../store/state'
import Completeness from '../../components/dashboardComponents/Completeness';
import LastApplied from '../../components/dashboardComponents/LastApplied';




const Dashboard = () => {
    const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="dashboard"
    return(()=>{state.tab=""})
  },[])

  return (
    <div
    //  className='p-4 gap-5 lg:grid lg:grid-cols-2'
     >
      <div className='flex flex-col xl:grid  xl:grid-cols-3 gap-2  p-4'>
       <TopTabs/>
       <Completeness/>
      </div>
       <div className=' flex flex-col xl:grid  xl:grid-cols-3 gap-2  p-4'>
          <Linechart/>
          {snap.accountType==="employer" && <LastApplied/>}
          {/* <Notifications/> */}
          {snap.accountType==="candidate" && <JobsApplied/>}
       </div>
       
    </div>
  )
}

export default Dashboard