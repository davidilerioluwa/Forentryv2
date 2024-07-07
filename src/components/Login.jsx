import React, { useState,useEffect } from "react";
import axios from "axios";
import { GrClose } from "react-icons/gr";
import { useSnapshot } from "valtio";
import state from "../store/state";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


function Login({ setOpenLogin }) {
  const [action,setAction] = useState("signIn")
  return (
    <motion.section
      className="fixed flex top-0 bottom-0 left-0 right-0   p-4  h-full z-40 text-sm"
      style={{ backgroundColor: "rgba(128, 128, 128, 0.8)" }}
    >
      {}
      <div className="bg-white relative px-6 py-4 m-auto w-full max-w-screen-xs  rounded-lg h-fit overflow-y-auto">
        <GrClose
          className="text-4xl absolute top-2 right-2 ml-auto cursor-pointer bg-lgray p-2 hover:bg-dblue hover:text-white rounded-md"
          onClick={() => setOpenLogin(false)}
        />
          <LoginDetails action={action} setAction={setAction} setOpenLogin={setOpenLogin} />
      </div>
    </motion.section>
  );
}

function LoginDetails({ action,setAction,setOpenLogin}) {
  const snap = useSnapshot(state);
  const navigate=useNavigate()
  const [accountType, setAccountType] = useState("employer")
  const [username, setUsername]= useState("")
  const [password,setPassword] =useState("")
  const [email,setEmail]= useState("")
  const [incorrectPassword, setIncorrectPassword]= useState(false)
  const [usernameorPassword,setUsernameorPassword] = useState("")

  
console.log(usernameorPassword);
  const authenticate = (e) => {
    e.preventDefault()
    let loginDetails
    const regex=  /^[a-zA-Z0-9.!#$%&'+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)$/;
    // console.log(vale);
    // const value= ""
    
    if(usernameorPassword.match(regex)){
      setEmail(usernameorPassword)
       loginDetails = {
        password: password,
        email:usernameorPassword
      }
    }else{
      setUsername(usernameorPassword)
      loginDetails = {
        username: usernameorPassword,
        password: password
      }
    }

   state.showLoading= true
    console.log(loginDetails);
    axios.post("/api/account/auth",loginDetails)
    .then((res)=>{
      const status = res.data.status
      if(status){
        state.loggedIn = status
        localStorage.setItem("userId",res.data.user.id)
        localStorage.setItem("userToken",res.data.token.access.token);
        state.accountType = res.data.user.account_type
        state.showLoading=false
        navigate("/tabs/dashboard")
        setOpenLogin(false);
        console.log(res);
      }
    })
    .catch((err)=>{
      state.showLoading=false
      {err.response.data.StatusCode=== "401" || "404"?setIncorrectPassword(true):""}
      console.log(err);
    })
  }


  const createAccount = (e) => {
          // state.loggedIn = true;
          // state.accountType=accountType
          // setOpenLogin(false);
          // setOpen(false);
          // navigate("/tabs/dashboard")
          e.preventDefault()
         state.showLoading= true
          const createAccountDetails = {
            username: username,
            email:email,
            password: password,
            account_type:accountType
          }
          
      console.log(createAccountDetails);
          axios.post("/api/account/create",createAccountDetails)
          .then((res)=>{
            const status = res.status
            if(status==201){
              state.loggedIn = status
              state.accountType = res.data.user.account_type
              state.showLoading=false
              state.email= res.data.user.email
              setOpenLogin(false)
              console.log(res.data);
              navigate("/activateAccount")
            }
            console.log(res);
          })
          .catch((err)=>console.log(err))
    
        }
  return (
    <motion.div
   initial="hidden"
   animate="show"
   variants={{
    hidden:{opacity:0,scale:1},
    show:{opacity:1,scale:1}
   }}
    transition={{
      duration: 0.7,
      ease: "easeInOut",
      times: [0, 0.2, 0.5, 0.8, 1],
      repeat: 0,
      repeatDelay: 1
    }}
    >
      <h1 className="text-center text-black font-bold pb-4 text-xl">
        Login
      </h1>
      <form action='' className='flex flex-col gap-4' onSubmit={(e) =>{
          if(action==="signIn"){
            authenticate(e)
          }else{
            createAccount(e)
          }
      } }>
        <div className="w-full flex justify-center text-vdblue">
          {action==="signIn"?""
          :
          <div className=" border border-dblue p-2 rounded-md flex gap-2 justify-center text-sm ">
            <span className={`${accountType==="employer"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
            <span className={`${accountType==="candidate"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Job Seeker</span>
          </div>
          }
        </div>
        <button
            type="submit"
            className=" w-full  p-2 mt-2 rounded-md border border-dblue"
          >
            Continue with Google
        </button>
        <span className={`text-red text-center text-lg ${incorrectPassword?"":"hidden"}`}>Incorrect username or password</span>
        <div className={`flex flex-col gap-1 text-sm ${action==="signIn"?"":"hidden"}`}>
          <label htmlFor=''>
            Email Address or Username
          </label>
          <input
          onChange={(e)=>setUsernameorPassword(e.target.value)}
            type="username or email"
            placeholder="username or email"
            className="border border-dblue rounded-md outline-none p-2"
          />
        </div>
        <div className={`flex flex-col gap-1 text-sm ${action==="signUp"?"":"hidden"}`}>
          <label htmlFor=''>
            Email Address
          </label>
          <input
          onChange={(e)=>setEmail(e.target.value)}
            type=" email"
            placeholder="email"
            className="border border-dblue rounded-md outline-none p-2"
          />
      </div>
      <div className={`flex flex-col gap-1 text-sm ${action==="signUp"?"":"hidden"}`}>
          <label htmlFor=''>
          Username
          </label>
          <input
          onChange={(e)=>setUsername(e.target.value)}
            type="username"
            placeholder="username"
            className="border border-dblue rounded-md outline-none p-2"
          />
      </div>

        <div className="flex flex-col gap-1 text-sm">
          <label htmlFor="">
            Password
          </label>
          <input
            onChange={(e)=>setPassword(e.target.value)}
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
            if(action==="signIn"){
              authenticate(e)
            }else{
              createAccount(e)
            }
          }}
        >
          {action==="signIn"?"Login":"Create"}
        </button>
      </form>

      {action==="signIn"?<p className="text-center pt-4">
        Don't have an account?
        <span
          className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
          onClick={() => setAction("signUp")}
        >
          SignUp
        </span>
      </p>:
      
      <p className="text-center py-4">
        Already have an account?
        <span
         className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
           onClick={() => setAction("signIn")}
         >
           SignIn
         </span>
       </p>
      }
    </motion.div>
  );
}

// function SignUpDetails({ setOpenSignUp }) {
//     const [accountType, setAccountType] = useState("employer");
   
//     const [username, setUsername]= useState("")
//     const [password,setPassword] =useState("")
//     const [email,setEmail] = useState("")
  
//     const authenticate = () => {
//       // state.loggedIn = true;
//       // state.accountType=accountType
//       // setOpenLogin(false);
//       // setOpen(false);
//       // navigate("/tabs/dashboard")
     
//       const createAccountDetails = {
//         username: username,
//         email:email,
//         password: password
//       }
  
//       axios.post("/api/account/create",createAccountDetails)
//       .then((res)=>{
//         const status = res.data.status
//         if(status){
//           state.loggedIn = status
//           state.accountType = res.data.user.account_type
//           console.log(res.data);
//         }
//       })
//       .catch((err)=>console.log(err))

//     }
    
//   return (
//     <motion.div
//    initial="hidden"
//    animate="show"
//    variants={{
//     hidden:{opacity:0},
//     show:{opacity:1}
//    }}
//     transition={{
//       duration: 0.7,
//       ease: "easeInOut",
//       times: [0, 0.2, 0.5, 0.8, 1],
//       repeat: 0,
//       repeatDelay: 1
//     }}
//     >
//       <h1 className="text-center text-black font-bold pb-4 text-xl">
//         Create a new <span className="text-dblue text-2xl">forEntry</span>{" "}
//         account
//       </h1>
//       <form action='' className='flex flex-col gap-4' onSubmit={(e) => {authenticate(e)}}>
//         <div className="w-full flex justify-center text-vdblue">
//           <div className=" border border-dblue p-2 rounded-md flex gap-2 justify-center text-sm ">
//             <span className={`${accountType==="employer"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`} onClick={()=>setAccountType("employer")}>Employer</span>
//             <span className={`${accountType==="candidate"?"bg-dblue text-white":""} p-2 rounded-md cursor-pointer`}  onClick={()=> setAccountType("candidate")}> Job Seeker</span>
//           </div>
//         </div>
//         <button
//             type="submit"
//             className=" w-full  p-2 mt-2 rounded-md border border-dblue"
//           >
//             Continue with Google
//         </button>
//         <div className='flex flex-col gap-1 text-sm'>
//           <label htmlFor=''>
//             Email Address
//           </label>
//           <input
//           onChange={(e)=>setEmail(e.target.value)}
//             type=" email"
//             placeholder="email"
//             className="border border-dblue rounded-md outline-none p-2"
//           />
//         </div>
//         <div className='flex flex-col gap-1 text-sm'>
//           <label htmlFor=''>
//           Username
//           </label>
//           <input
//           onChange={(e)=>setUsername(e.target.value)}
//             type="username"
//             placeholder="username or email"
//             className="border border-dblue rounded-md outline-none p-2"
//           />
//         </div>

//         <div className="flex flex-col gap-1 text-sm">
//           <label htmlFor="">
//             Password
//           </label>
//           <input
//             onChange={(e)=>setPassword(e.target.value)}
//             type="password"
//             placeholder="password"
//             className="border border-dblue  rounded-md outline-none p-2"
//           />
//         </div>

//         <div className="flex justify-between">
//           <div className="flex items-center gap-2">
//             <input type="checkbox" />
//             <p>Remember me</p>
//           </div>
//         </div>
      

//         <button
//           className="bg-dblue font-bold hover:bg-lblue h-12 rounded-md text-lgray"
//           onClick={(e)=>authenticate(e)}
//         >
//           LOGIN
//         </button>
//       </form>
//       <p className="text-center py-4">
//         Already have an account?
//         <span
//           className="font-bold text-dblue hover:text-dblue cursor-pointer pl-2"
//           onClick={() => setOpenSignUp(false)}
//         >
//           SignIn
//         </span>
//       </p>
//     </motion.div>
//   );
// }

export default Login;
