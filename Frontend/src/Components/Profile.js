import React, { useState } from "react";

const Profile = ()=>{

    const [name,SetName] = useState("");
    const [age,SetAge] = useState("");
    const [phone,SetPhone] = useState("");
    const [role,SetRole] = useState("");
    const showProfile = async()=>{
    let profile =await fetch('http://localhost:5000/Profile',{
        method:'post',
        body:JSON.stringify({ name,age,phone,role}),
        headers:{
            'content-Type':'application/json'
        }
    });
    let result = await profile.json();
    console.log(result);

 }

return(
<div className="add-profile">
    <div className="add-left">
    <input type="text" placeholder="name" value={name} onChange={(e)=>{SetName(e.target.value)}}/>
    <input type="text" placeholder="Age" value={age} onChange={(e)=>{SetAge(e.target.value)}}/>
    <input type="text" placeholder="phone" value={phone} onChange={(e)=>{SetPhone(e.target.value)}}/>
    <input type="text" placeholder="role" value={role} onChange={(e)=>{SetRole(e.target.value)}}/>
    
    <div>
        <button className="profilebtn" onClick={showProfile}>helo</button>
    </div>
    </div>
</div>
)
}
export default Profile;