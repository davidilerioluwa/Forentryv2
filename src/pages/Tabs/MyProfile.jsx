import React,{useEffect} from 'react'
import state from '../../store/state'
import { useSnapshot } from 'valtio'

const MyProfile = () => {
    const snap=useSnapshot(state)
    useEffect(()=>{
      state.tab="myProfile"
      return(()=>{state.tab=""})
    },[])
  return (
    <div>MyProfile</div>
  )
}

export default MyProfile