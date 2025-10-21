import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Signup =()=>{
    const [Name,SetName] = useState ("");
    const [Phone,SetPhone] = useState ("");
    const [Pass,SetPass] = useState ("");
    const navigate = useNavigate();
    useEffect(()=>{
        const auth = localStorage.getItem('user');
        if(auth){
            navigate('/')
        }

    })

    const collectData =async ()=>{
        let result = await fetch('http://localhost:5000/register',{
            method: 'Post',
            body: JSON.stringify({  name: Name,phone: Phone,pass: Pass,}),
            headers :{
                'Content-Type':'application/json'
            },
        });
        result = await result.json()
        localStorage.setItem("user",JSON.stringify(result));
        console.log(result);
        
        if(result){
            
            navigate('/Product')
        }
    }
    const Submit =()=>{
        console.log(Name,Phone,Pass);
    }
    return(
        <div>
            <h1>Signup</h1>
            <input className="Inputbox" type="text" value={Name} onChange={(e)=>SetName(e.target.value)} placeholder="Enter name" />
            <input className="Inputbox" type="text" value={Phone} onChange={(e)=>SetPhone(e.target.value)}  placeholder="Phone" />
            <input className="Inputbox" type="text" value={Pass} onChange={(e)=>SetPass(e.target.value)}  placeholder="Pasword" />
            <button className="Inputbox" onClick={collectData} type="button">Sighup</button>
        </div>
    )
}
export default Signup; 