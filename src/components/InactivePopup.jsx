import React from 'react'
import { useNavigate } from 'react-router-dom'


const InactivePopup = ({showPopup,setShowPopup,setOpenLogin,from}) => {
    const navigate=useNavigate()
  return (
    <div className={`fixed flex items-center justify-center items-center h-screen w-screen bg-black top-0 left-0 z-50  ${showPopup?"":"hidden"}`}
    style={{ backgroundColor: 'rgba(128, 128, 128, 0.7)' }}
    >
      
      <div className="relative bg-white flex flex-col items-center justify-center p-8 m-auto my-80 w-full md:w-4/5 xl:w-2/5 rounded-lg max-h-screen overflow-y-auto">
        <div onClick={()=>setShowPopup(false)} className="absolute top-2 right-2 rounded-md w-8 h-8 bg-red flex items-center justify-center cursor-pointer" >
          <span className=" text-xl text-white pb-1">x</span>
        </div>
        <h1 className="w-full pb-2 text-center font-bold text-dblue">You will be redirected to verify your email address</h1>
        <button onClick={()=>{
            setOpenLogin(false)
            setShowPopup(false)
            navigate(`activateAccount/${from}`)
        }} className='text-dblue border border-dblue rounded-md px-3 py-1.5'>Redirect</button>
      </div>
    </div>
  )
}

export default InactivePopup