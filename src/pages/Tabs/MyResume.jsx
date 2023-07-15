import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'

const MyResume = () => {
  const snap=useSnapshot(state)
  useEffect(()=>{
    state.tab="myResume"
    return(()=>{state.tab=""})
  },[])
  return (
    <div>MyResume</div>
  )
}

export default MyResume