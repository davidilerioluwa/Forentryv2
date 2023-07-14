import { proxy } from "valtio";
import chats from "./chats";

const state=proxy({
  tab:"",
  loggedIn:false,
  accountType:"candidate",
  jobPostPreview:{
    companyDetails:{},
    salary:{},
    benefits:{}
  },
  activeChat:1,
  

})
export default state