import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

const UpdateProduct = ()=>{
    const [name,SetName] = useState('');
    const [price,SetPrice] = useState('');
    const [category,SetCategory] = useState('');
    const [company,SetCompany] = useState('');
    const params = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
       UpdateProduct();
    },[])
    const UpdateProduct = async()=>{
        let result = await fetch(`http://localhost:5000/product/${params.id}`);
        result =  await result.json();
        SetName(result.name)
        SetPrice(result.price)
        SetCompany(result.company)
        SetCategory(result.category)
      
        }
        const UpdateProductDetails = async()=>{
            let result = await fetch(`http://localhost:5000/product/${params.id}`,{
            method: 'put',
            body:JSON.stringify({name,price,category,company}),
            headers:{
                'content-Type':"application/json"
            }
        });
        result = await result.json()
        navigate('/product')
    }

    return(
        <div className="addproducts"> 
            <input type="text" placeholder=" Name" value={name}  onChange={(e)=>{SetName(e.target.value)}}/>
            <input type="text" placeholder=" Price"  value={price}  onChange={(e)=>{SetPrice(e.target.value)}}/>
            <input type="text" placeholder=" category" value={category} onChange={(e)=>{SetCategory(e.target.value)}}/>
            <input type="text" placeholder=" company"  value={company} onChange={(e)=>{SetCompany(e.target.value)}}/>
            <button type="button" className="Button" onClick={UpdateProductDetails}>Update Product</button>
        </div>
    )
}
export default UpdateProduct;