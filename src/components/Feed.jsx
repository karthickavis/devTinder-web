import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../constants/api";
import { addFeed } from "../utils/feedSlice";
import { useDispatch, useSelector } from "react-redux";
import UserCard from "./Usercard";
const Feed =()=>{
   const dispatch=useDispatch()
   const feed=useSelector(store=>store.feed)
   console.log(feed)
    const fetchFeed=async()=>{
        try{
            if(feed) return;
    const res= await axios.get(BASE_URL+"/user/feed",{withCredentials:true})
   dispatch(addFeed(res?.data?.data))

        }catch(err){
            console.log(err.message)
        }
    }

    useEffect(()=>{
       fetchFeed()
    },[])

    if(!feed)return;
    if(feed.length===0) return <h1 className="text-center font-bold text-2xl mt-3">No users </h1>
    return ( 

       feed && <div className="flex justify-center mt-2">
            <UserCard user={feed[0]}/>
        </div>
    )
}
export default Feed;