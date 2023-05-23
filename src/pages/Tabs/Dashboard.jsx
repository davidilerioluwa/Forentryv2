import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import TopTabs from '../../components/dashboardComponents/TopTabs';
import Linechart from '../../components/dashboardComponents/Linechart';
import Notifications from '../../components/dashboardComponents/Notifications';
import JobsApplied from '../../components/dashboardComponents/JobsApplied';
import state from '../../store/state'




const Dashboard = () => {
    const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="dashboard"
    return(()=>{state.tab=""})
  },[])

  return (
    <div className='p-4 gap-5 lg:grid lg:grid-cols-2'>
      <div>
       <TopTabs/>
      </div>
       <div className='bg-white'>
          {/* <Linechart/> */}
          <Notifications/>
          <JobsApplied/>
       </div>
       
    </div>
  )
}

export default Dashboard