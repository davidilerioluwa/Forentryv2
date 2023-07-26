import React, { useState } from "react";
import { GrClose } from "react-icons/gr";
import { useSnapshot } from "valtio";
import state from "../store/state";
import { useNavigate } from "react-router-dom";

function Login({ setOpenLogin, setOpen }) {
  const [openSignUp, setOpenSignUp] = useState(false);
 
  return (
    <section
      className="fixed flex top-0 bottom-0 left-0 right-0  p-4 w-full h-full z-50"
      style={{ backgroundColor: "rgba(128, 128, 128, 0.8)" }}
    >
      <div className="bg-white relative p-8 m-auto w-full max-w-screen-sm  rounded-lg h-full overflow-y-auto">
        <GrClose
          className="text-4xl absolute top-2 right-2 ml-auto cursor-pointer bg-lgray p-2 hover:bg-dblue hover:text-white rounded-md"
          onClick={() => setOpenLogin(false)}
        />
        {openSignUp ? (
          <SignUpDetails
            setOpenSignUp={setOpenSignUp}
            setOpenLogin={setOpenLogin}
          />
        ) : (
          <LoginDetails
            setOpenSignUp={setOpenSignUp}
            setOpenLogin={setOpenLogin}
            setOpen={setOpen}
          />
        )}
      </div>
    </section>
  );
}

function LoginDetails({ setOpenSignUp, setOpenLogin, setOpen }) {
  const snap = useSnapshot(state);
  const navigate=useNavigate()
  const [accountType, setAccountType] = useState("employer");
  return (
    <>
      <h1 className="text-center text-black font-bold pb-4 text-xl">
        Login to <span className="text-dblue text-2xl">forEntry</span>
      </h1>
      <form action='' className='flex flex-col gap-4'>
        <div className="w-full flex justify-center text-vdblue">
          <div className=" bg-vlblue p-2 rounded-md flex gap-2 justify-center">
            <span className={`${accountType==="employer"?"bg-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
            <span className={`${accountType==="candidate"?"bg-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Candidate</span>
          </div>
        </div>
          
        <div className='flex flex-col gap-2'>
          <label htmlFor='' className=' font-bold'>
            Email
          </label>
          <input
            type="email"
            placeholder="email"
            className="bg-vlblue  rounded-md outline-none p-4"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="" className=" font-bold">
            Password
          </label>
          <input
            type="password"
            placeholder="password"
            className="bg-vlblue  rounded-md outline-none p-4"
          />
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <input type="checkbox" />
            <p>Remember me</p>
          </div>
          <p className="text-dblue font-bold cursor-pointer">
            forgot password?
          </p>
        </div>
      

        <button
          className="bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray"
          onClick={(e) => {
            e.preventDefault();
            state.loggedIn = true;
            state.accountType=accountType
            setOpenLogin(false);
            setOpen(false);
            navigate("/tabs/dashboard")
          }}
        >
          LOGIN
        </button>
      </form>

      <p className="text-center py-4">
        Don't have an account?
        <span
          className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
          onClick={() => setOpenSignUp(true)}
        >
          SignUp
        </span>
      </p>
      <h1 className="text-center font-bold my-2"> OR</h1>
      {/* <button
        type="submit"
        className=" w-full  hover:bg-dblue p-4 rounded-md text-dblue hover:text-lgray border border-dblue"
      >
        LogIn with Facebook
      </button> */}
      <button
        type="submit"
        className=" w-full  p-4 mt-4 rounded-md text-red border border-red hover:bg-red hover:text-white"
      >
        LogIn with Gmail
      </button>
    </>
  );
}

function SignUpDetails({ setOpenSignUp }) {
    const [accountType, setAccountType] = useState("employer");
  return (
    <>
      <h1 className="text-center text-black font-bold pb-4 text-xl">
        Create a new <span className="text-dblue text-2xl">forEntry</span>{" "}
        account
      </h1>
      <form action="" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
        <div className="w-full flex justify-center text-vdblue">
          <div className=" bg-vlblue p-2 rounded-md flex gap-2 justify-center">
            <span className={`${accountType==="employer"?"bg-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
            <span className={`${accountType==="candidate"?"bg-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Candidate</span>
          </div>
        </div>
          <label htmlFor="" className="font-bold">
            Email
          </label>
          <input
            type="email"
            placeholder="email"
            className="bg-vlblue  rounded-md outline-none p-4"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="" className=" font-bold">
            Password
          </label>
          <input
            type="password"
            placeholder="password"
            className="bg-vlblue  rounded-md outline-none p-4"
          />
        </div>

        <button className="bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray">
          SIGN UP
        </button>
      </form>
      <p className="text-center py-4">
        Already have an account?
        <span
          className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
          onClick={() => setOpenSignUp(false)}
        >
          SignIn
        </span>
      </p>
      <h1 className="text-center font-bold my-2"> OR</h1>
      {/* <button
        type="submit"
        className=" w-full  hover:bg-dblue p-4 rounded-md text-dblue hover:text-lgray border border-dblue"
      >
        LogIn with Facebook
      </button> */}
      <button
        type="submit"
        className=" w-full  p-4 mt-4 rounded-md text-red border border-red hover:bg-red hover:text-white"
      >
        LogIn with Gmail
      </button>
    </>
  );
}

export default Login;
