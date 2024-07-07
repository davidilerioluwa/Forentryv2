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
  userToken:"",
  activeChat:1,
  showFooter:true,
  showNavbar:true,
  showLoading: false,
  email:"davidilerioluwa1998@gmail.com"

})
export default state