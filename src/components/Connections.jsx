import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addConnection } from "../utils/connectionSlice"
import axios from "axios"
import { BASE_URL } from "../constants/api"
import{Link} from "react-router-dom"
const Connections=()=>{
   const dispatch=useDispatch()
   const connection=useSelector((store)=>store.connection)
    const fetchConnetions=async()=>{
        try{
            const res=await axios.get(BASE_URL+"/user/connection",{withCredentials:true})
            dispatch(addConnection(res.data.data))


        }catch(err){
            console.log(err.message)
        }
    }
    useEffect(()=>{
        fetchConnetions()
    },[])
    if(!connection)return;
    if(connection.length===0) return <h1 className="text-center font-bold text-2xl mt-3">No Connection </h1>
    return(
        connection &&
    <div className="flex flex-col justify-center items-center gap-5 mt-5 mb-5">
        <h1 className="text-3xl font-bold">Connections</h1>
        {connection.map((item)=>(
            <div key={item._id} className="border border-amber-50  w-72 sm:w-1/2 flex gap-5 items-center p-2 rounded-2xl">
                <div>
                    <img src={item.photoUrl} className="h-20 w-20 rounded-2xl"/>
                </div>
                <div>
                <h1 className="font-bold text-xl">{item.firstName +" " + item.lastName}</h1>
                {item.age && item.gender && <p>{item.age +" "+ item.gender}</p>}
                <p>{item.about}</p>
                </div>
                <div><Link to={`/chat/${item._id}`}><button className="bg-amber-500 text-white px-4 py-2 rounded-2xl">Chat</button></Link></div>
            </div>
        ))}

    </div>
)
}
export default Connections