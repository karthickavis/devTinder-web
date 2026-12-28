import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addRequest,removeRequest } from "../utils/requestSlice"
import { BASE_URL } from "../constants/api"
const Requests=()=>{
    const dispatch=useDispatch()
    const requests=useSelector((store)=>store.requests)
    const fetchRequest=async()=>{
        try{
            const res=await axios.get(BASE_URL+"/user/request/pending",{withCredentials:true})
            console.log(res.data.data)
            dispatch(addRequest(res.data.data))
        }catch(err){
            console.log(err.message)
        }
    }
    useEffect(()=>{
       fetchRequest()
    },[])
    const requestReview=async(status,requestId)=>{
        try{
           const res=await axios.post(BASE_URL+"request/review/"+status+"/"+requestId,{},{withCredentials:true})
           console.log(res)
           dispatch(removeRequest(requestId))
        }catch(err){
            console.log(err.message)
        }

    }
    if(!requests)return;
    if(requests.length===0) return <h1 className="text-center font-bold text-2xl mt-3">No Connection Request</h1>
    return(
        requests &&
        <div className="flex flex-col justify-center items-center gap-5 mt-10">
            <h1 className="text-3xl font-bold">Connection Requests</h1>
            {requests.map((item)=>{
                const {firstName,lastName,age,gender,about,photoUrl}=item.fromUserId;
               return <div key={item._id} className="border border-amber-50  w-72 sm:w-1/2 flex gap-5 items-center p-2 rounded-2xl">
                <div>
                    <img src={photoUrl} className="h-20 w-20 rounded-2xl"/>
                </div>
                <div>
                <h1 className="font-bold text-xl">{firstName +" " +lastName}</h1>
                {age && gender && <p>{age +" "+gender}</p>}
                <p>{about}</p>
                </div>
                <div className="flex gap-2">
                <button className="btn btn-primary" onClick={()=>requestReview("rejected",item._id)}>Reject</button>
                  <button className="btn btn-secondary" onClick={()=>requestReview("accepted",item._id)}>Accept</button>
                 </div>
            </div>
            })}
        </div>
    )
}
export default Requests