import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../constants/api";


const Login =()=>{
    const [emailId,setEmailId]=useState("")
    const [password,setPassword]=useState("")
    const [firstName,setFirstName]=useState("")
    const [lastName,setLastName]=useState("")
    const [isLoginOpen,setIsLoginOpen]=useState(true)
    const [error,setError]=useState("")
    const navigate=useNavigate()
    const dispatch=useDispatch()

    const handleLogin=async ()=>{
        try{
         
          const res=await axios.post(BASE_URL+"/login",{
            emailId,password
        },{withCredentials:true})
        dispatch(addUser(res.data.data))
        navigate("/")
        setEmailId("")
        setPassword("")
        setError("")
        }catch(err){
          setError("invalid Credentials")
           console.log("error :",err.message)
        }
       
    }

    const handleSignup=async()=>{
      try{
        const res=await axios.post(BASE_URL+"/signup",{firstName,lastName,emailId,password},{withCredentials:true})
        // dispatch(addUser(res.data.data))
        setIsLoginOpen((value)=>!value)
        setFirstName("")
        setLastName("")
        setEmailId("")
        setPassword("")
        setError("")
      }catch(err){
            setError("invalid Credentials")
           console.log("error :",err.message)
      }

    }
    return(
       <div className='flex justify-center items-center mt-20 p-2'>
         <div className="card card-dash bg-base-300 min-w-72 w-96">
  <div className="card-body">
    <h2 className="card-title justify-center text-2xl">{isLoginOpen?"Login":"Signup"}</h2>
   {!isLoginOpen && <>
    <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="firstName">First Name</label>
  <input type="text" id="firstName" className="input" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
  
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="lastName">Last Name</label>
  <input type="text" id="lastName" className="input" value={lastName} onChange={(e)=>setLastName(e.target.value)} />

</fieldset>
   </div>
   </>}
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">Email Id</label>
  <input type="email" id="email" className="input" value={emailId} onChange={(e)=>setEmailId(e.target.value)}/>
 
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="password">Passsword</label>
  <input type="password" id="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} />

</fieldset>
   </div>
   <p className="text-red-500">{error}</p>
    <div className="card-actions justify-center mt-2">
      <button className="btn btn-primary" onClick={isLoginOpen?handleLogin:handleSignup}>{isLoginOpen?"Login":"Signup"}</button>
    </div>
    <p  className="text-center mt-3" onClick={()=>setIsLoginOpen((value)=>!value)}>{isLoginOpen?"new User ! Signup here":"Exsiting User ! Login here"}</p>
  </div>
</div>
       </div>
    )
}
export default Login;