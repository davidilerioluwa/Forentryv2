import { proxy } from "valtio";

const state=proxy({
  tab:"",
  loggedIn:false
})
export default state