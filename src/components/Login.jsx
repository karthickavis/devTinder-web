import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../constants/api";


const Login =()=>{
    const [emailId,setEmailId]=useState("karthick@123.com")
    const [password,setPassword]=useState("Karthick@123")
    const [error,setError]=useState("")
    const navigate=useNavigate()
    const dispatch=useDispatch()

    const handleLogin=async ()=>{
        try{
          const res=await axios.post(BASE_URL+"login",{
            emailId,password
        },{withCredentials:true})
        dispatch(addUser(res.data.data))
        navigate("/")
        }catch(err){
          setError(err.response.data)
           console.log("error :",err.message)
        }
       
    }
    return(
       <div className='flex justify-center items-center mt-20 p-2'>
         <div className="card card-dash bg-base-300 min-w-72 w-96">
  <div className="card-body">
    <h2 className="card-title justify-center text-2xl">Login</h2>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">Email Id</label>
  <input type="email" id="email" className="input" value={emailId} onChange={(e)=>setEmailId(e.target.value)}/>
  <p>{emailId}</p>
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="password">Passsword</label>
  <input type="text" id="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} />
  <p>{password}</p>
</fieldset>
   </div>
   <p className="text-red-500">{error}</p>
    <div className="card-actions justify-center mt-2">
      <button className="btn btn-primary" onClick={handleLogin}>login</button>
    </div>
  </div>
</div>
       </div>
    )
}
export default Login;