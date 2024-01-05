import React, { useState } from "react";
import { GrClose } from "react-icons/gr";
import { useSnapshot } from "valtio";
import state from "../store/state";
import { useNavigate } from "react-router-dom";

function Login({ setOpenLogin, setOpen }) {
  const [openSignUp, setOpenSignUp] = useState(false);
 
  return (
    <section
      className="fixed flex top-0 bottom-0 left-0 right-0   p-4  h-full z-50 text-sm"
      style={{ backgroundColor: "rgba(128, 128, 128, 0.8)" }}
    >
      <div className="bg-white relative px-6 py-4 m-auto w-full max-w-screen-xs  rounded-lg h-fit overflow-y-auto">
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
        Login
      </h1>
      <form action='' className='flex flex-col gap-4'>
        <div className="w-full flex justify-center text-vdblue">
          <div className=" border border-dblue p-2 rounded-md flex gap-2 justify-center text-sm ">
            <span className={`${accountType==="employer"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
            <span className={`${accountType==="candidate"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Job Seeker</span>
          </div>
        </div>
        <button
            type="submit"
            className=" w-full  p-2 mt-2 rounded-md border border-dblue"
          >
            Continue with Google
        </button>
        <div className='flex flex-col gap-1 text-sm'>
          <label htmlFor=''>
            Email Address
          </label>
          <input
            type="email"
            placeholder="email"
            className="border border-dblue rounded-md outline-none p-2"
          />
        </div>

        <div className="flex flex-col gap-1 text-sm">
          <label htmlFor="">
            Password
          </label>
          <input
            type="password"
            placeholder="password"
            className="border border-dblue  rounded-md outline-none p-2"
          />
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <input type="checkbox" />
            <p>Remember me</p>
          </div>
          <p className="text-dblue cursor-pointer">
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

      <p className="text-center pt-4">
        Don't have an account?
        <span
          className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
          onClick={() => setOpenSignUp(true)}
        >
          SignUp
        </span>
      </p>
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
      <form action='' className='flex flex-col gap-4'>
        <div className="w-full flex justify-center text-vdblue">
          <div className=" border border-dblue p-2 rounded-md flex gap-2 justify-center text-sm ">
            <span className={`${accountType==="employer"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
            <span className={`${accountType==="candidate"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Job Seeker</span>
          </div>
        </div>
        <button
            type="submit"
            className=" w-full  p-2 mt-2 rounded-md border border-dblue"
          >
            Continue with Google
        </button>
        <div className='flex flex-col gap-1 text-sm'>
          <label htmlFor=''>
            Email Address
          </label>
          <input
            type="email"
            placeholder="email"
            className="border border-dblue rounded-md outline-none p-2"
          />
        </div>

        <div className="flex flex-col gap-1 text-sm">
          <label htmlFor="">
            Password
          </label>
          <input
            type="password"
            placeholder="password"
            className="border border-dblue  rounded-md outline-none p-2"
          />
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <input type="checkbox" />
            <p>Remember me</p>
          </div>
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
        Already have an account?
        <span
          className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
          onClick={() => setOpenSignUp(false)}
        >
          SignIn
        </span>
      </p>
    </>
  );
}

export default Login;
