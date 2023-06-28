import { proxy } from "valtio";

const state=proxy({
  tab:"",
  loggedIn:false,
  jobPostPreview:{
    companyDetails:{},
    salary:{},
    benefits:{}
  },
})
export default state