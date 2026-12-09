const UserCard=({user})=>{
 const {firstName,lastName,skills,about,photoUrl,age,gender}=user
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
        <button className="btn btn-primary">Ignorned</button>
      <button className="btn btn-primary">Interested</button>
    </div>
  </div>
</div>
    )
}
export default UserCard