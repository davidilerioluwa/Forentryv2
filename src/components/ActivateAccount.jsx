import axios from 'axios'
import React, { useState } from 'react'
import { useSnapshot } from 'valtio'
import state from '../store/state'
import { useNavigate } from 'react-router-dom'

const ActivateAccount = () => {
    const snap=useSnapshot(state)
    const navigate= useNavigate()
    const [otp,setOtp] = useState("")
    console.log(otp);

    const resendOtp= ()=>{
        axios.post("https://api.forentry.io/account/activate/resend",{email:state.email})
        .then((res)=>{
          console.log(res.response);
        })
        .catch((err)=>console.log(err))
    }
    const activate = (e)=>{
        e.preventDefault()
        state.showLoading=true
        const otpObject={
            email:snap.email,
            otp:otp
        }
        axios.post("https://api.forentry.io/account/activate",otpObject)
        .then((res)=>{
            console.log(res)
            state.showLoading=false
            alert("your account has been activated")
            navigate("/tabs/dashboard")
        })
        .catch((err)=>console.log(err))
    }
  return (
    <div className='h-screen w-full flex justify-center items-center'>
        <form className='bg-white h-fit w-80 drop-shadow-md p-4 rounded-md flex flex-col gap-4 items-center'>
            <h1 className='text-center font-bold'>Activate Account</h1>
            <p className='text-sm'>An otp code has been sent to your email, enter your otp code below to activate your account</p>
            <div className='flex gap-2'>
                <input type='text' className='border border-dblue rounded-md outline-none px-2' onChange={(e)=>setOtp(e.target.value)}/>
                <span className='text-dblue text-sm cursor-pointer' onClick={()=>resendOtp()}>resend code</span>
            </div>
            <button onClick={(e)=>activate(e)} className='text-dblue border border-dblue rounded-md px-3 py-1.5'>Activate</button>
        </form>
        
    </div>
  )
}

export default ActivateAccount