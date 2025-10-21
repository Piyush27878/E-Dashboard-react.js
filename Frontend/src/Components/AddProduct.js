import React, { useState } from "react";

const AddProduct = ()=>{
    const [name,SetName] = useState('');
    const [price,SetPrice] = useState('');
    const [category,SetCategory] = useState('');
    const [company,SetCompany] = useState('');
    const AddButton = async()=>{
        const userId = JSON.parse( localStorage.getItem('user'))._id;
        let responce = await fetch('http://localhost:5000/add-product',{
        method:'post',
        body: JSON.stringify({name,price,category,company,userId}),
        headers:{
            "Content-type":"application/json"
        }
    });
    let result = await responce.json();
    console.log(result)



    }
    return(
        <div className="addproducts"> 
            <input type="text" placeholder=" Name" value={name}  onChange={(e)=>{SetName(e.target.value)}}/>
            <input type="text" placeholder=" Price"  value={price}  onChange={(e)=>{SetPrice(e.target.value)}}/>
            <input type="text" placeholder=" category" value={category} onChange={(e)=>{SetCategory(e.target.value)}}/>
            <input type="text" placeholder=" company"  value={company} onChange={(e)=>{SetCompany(e.target.value)}}/>
            <button type="button" className="Button" onClick={AddButton}>Add Product</button>
        </div>
    )
}
export default AddProduct;