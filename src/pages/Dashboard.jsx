import React, { useEffect } from 'react'
import { useSnapshot } from 'valtio'
import state from '../store/state'

const Dashboard = () => {
    const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="dashboard"
  },[])
// console.log(snap);
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard