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
    <div className='p-2  '>
       <TopTabs/>
       <div className='grid lg:grid-cols-2 gap-5 mt-5'>
          <Linechart/>
          <Notifications/>
       </div>
       <JobsApplied/>
    </div>
  )
}

export default Dashboard