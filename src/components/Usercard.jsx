import axios from "axios";
import { BASE_URL } from "../constants/api";
import  {useDispatch} from "react-redux";
import { removeFeed } from "../utils/feedSlice";
const UserCard=({user})=>{
 const {_id,firstName,lastName,skills,about,photoUrl,age,gender}=user;
 const dispatch=useDispatch()


   const handleSendRequest=async(status,userId)=>{
    try{
         const res=await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,{},{withCredentials:true});
         dispatch(removeFeed(userId))
    
    }catch(err){
      console.log(err.message)
    }
   }

    return(
         <div className="card bg-base-300  w-72 md:w-96 shadow-sm p-2" >
  <figure>
    <img
      src={photoUrl}
      alt="user" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{firstName + " " + lastName}</h2>
    <p>{about}</p>
    <div className="card-actions justify-around mt-2">
        <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored",_id)}>Ignorned</button>
      <button className="btn btn-primary" onClick={()=>handleSendRequest("interested",_id)}>Interested</button>
    </div>
  </div>
</div>
    )
}
export default UserCard