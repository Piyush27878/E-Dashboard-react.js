import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login =()=>{
    const [phone,SetPhone]= useState('');
    const [pass,SetPass] = useState('');
    const navigate = useNavigate();
    const handlelogin=async()=>{
        console.log(phone,pass);
        let result = await fetch('http://localhost:5000/login',{
            method:'post',
            body: JSON.stringify({phone,pass}),
            headers :{
                'Content-Type':'application/json'
            },
        })
        result = await result.json();
        console.log(result);
        if(result.name){
            localStorage.setItem('user',JSON.stringify(result));
            navigate('/product');
        }else{
            alert("please enter correct phone and pass")
        }
      
    }
    return(
        <div>
            <h1>login</h1>
            <div className="login">
            <input type="text" placeholder="Phone"  
            onChange={(e)=>SetPhone(e.target.value)} value={phone}/>
            <input type="text" placeholder="Password" 
            onChange={(e)=>SetPass(e.target.value)} value={pass}/>
            <button type="button" onClick={handlelogin}>Submit</button>
           </div>
        </div>
    )
}
export default Login