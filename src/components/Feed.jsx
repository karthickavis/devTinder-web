import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../constants/api";
import { addFeed } from "../utils/feedSlice";
import { useDispatch, useSelector } from "react-redux";
import UserCard from "./Usercard";
const Feed =()=>{
   const dispatch=useDispatch()
   const feed=useSelector(store=>store.feed)
    const fetchFeed=async()=>{
        try{
            if(feed) return;
    const res= await axios.get(BASE_URL+"user/feed",{withCredentials:true})
   dispatch(addFeed(res.data.data))

        }catch(err){
            console.log(err.message)
        }
    }

    useEffect(()=>{
       fetchFeed()
    },[])
    return ( 

       feed && <div className="flex justify-center mt-2">
            <UserCard user={feed[0]}/>
        </div>
    )
}
export default Feed;