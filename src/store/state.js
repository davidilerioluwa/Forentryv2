import { proxy } from "valtio";

const state=proxy({
  tab:"",
  loggedIn:false,
  jobPostPreview:{
    companyDetails:{
      companyName:"",
      companyWebsite:"",
      companyTagline:"",
      companyLogo:"",
      companyPhone:""
    }
  },
})
export default state