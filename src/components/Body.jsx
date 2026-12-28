import Navbar from "./Navbar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { BASE_URL } from "../constants/api";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import axios from "axios";
const Body=()=>{
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const fetchUser=async()=>{
        try{
            const data=await axios.get(BASE_URL+"/profile/view",{withCredentials:true});
            dispatch(addUser(data.data))

        }catch(err){
            if(err.status===401){
                navigate("/login")
            }
            console.log(err.message)
        }
    }

    useEffect(()=>{
     fetchUser()
    },[])
    return(
        <div>
           <Navbar/>
           <Outlet/>
        </div>
    )
}
export default Body;