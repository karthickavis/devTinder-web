import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constants/api";

import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
const Editprofile=({user})=>{
    const [firstName,setFirstName]=useState(user.firstName)
    const [lastName,setLastName]=useState(user.lastName)
    const [age,setAge]=useState(user.age || "")
    const [gender,setGender]=useState(user.gender || "")
    const [about,setAbout]=useState(user.about)
    const [photoUrl,setPhotoUrl]=useState(user.photoUrl)
    const [error,setError]=useState("")
    const [showToast,setShowToast]=useState(false)

    const dispatch=useDispatch()

    const editProfile=async()=>{
        setError("")
        try{
            const res=await axios.patch(BASE_URL+"/profile/edit",{firstName,lastName,age,gender,about,photoUrl},{withCredentials:true})
            dispatch(addUser(res.data.data))
            setShowToast(true)

        setTimeout(() => {
            setShowToast(false)
        },3000);
        }catch(err){
            setError(err?.response?.data)
        
        }
    }
    return(
     <div className='flex justify-center items-center mt-5 p-2'>
         <div className="card card-dash bg-base-300 min-w-72 w-96">
  <div className="card-body">
    <h2 className="card-title justify-center text-2xl">Edit Profile</h2>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">firstName</label>
  <input type="email" id="email" className="input" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
  
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">lastName</label>
  <input type="email" id="email" className="input" value={lastName} onChange={(e)=>setLastName(e.target.value)}/>
  
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">Age</label>
  <input type="email" id="email" className="input" value={age} onChange={(e)=>setAge(e.target.value)}/>
  
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">Gender</label>
  <input type="email" id="email" className="input" value={gender} onChange={(e)=>setGender(e.target.value)}/>
  
</fieldset>
   </div>
   <div>
     <fieldset className="fieldset">
  <label className="label" htmlFor="email">PhotoUrl</label>
  <input type="email" id="email" className="input" value={photoUrl} onChange={(e)=>setPhotoUrl(e.target.value)}/>
  
</fieldset>
   </div>
   <div>

<fieldset className="fieldset">
  <legend className="fieldset-legend">About</legend>
  <textarea className="textarea h-24" placeholder="Bio" value={about} onChange={(e)=>setAbout(e.target.value)}></textarea>
</fieldset>
   </div>
   <div>
    
   </div>
  <p className="text-red-500">{error}</p>
    <div className="card-actions justify-center mt-2">
      <button className="btn btn-primary" onClick={editProfile}>Save Profile</button>
    </div>
  </div>
</div>
 {showToast && <div className="toast toast-top toast-center">
  <div className="alert alert-success">
    <span>Profile Save Successfully.</span>
  </div>
</div>}
       </div>
    )
}
export default Editprofile;