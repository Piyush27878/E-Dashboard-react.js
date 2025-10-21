import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Product=()=>{
    const [Products,setProducts]=useState([]);

    useEffect(()=>{
        getProducts();
        
    },[])

    const getProducts=async()=>{
        let result = await fetch('http://localhost:5000/list-product');
        result = await result.json();
        setProducts(result);
        console.log(result)
    }
    const deleteProduct = async(id)=>{
        let result = await fetch(`http://localhost:5000/product/${id}`,{
            method:'Delete'
        });
        result = await result.json()
        if(result){
            alert(" deleted");
            console.log("deleted")
            getProducts();
        }
    }
    
    return(
        <div className="product-list">
            <h3>Product list</h3>
            <ul>
                <li> s.no </li>
                <li> Name </li>
                <li> Brand </li>
                <li> catagery</li>
                <li> Price</li>
                <li>action</li>
            </ul>

            {
                Products.map((item,index)=>
                       <ul>
                <li>{index+1}</li>
                <li> {item.name} </li>
                <li> {item.company} </li>
                <li>{item.category}</li>
                <li> {item.price}</li>
                <li>
                    <button onClick={()=>deleteProduct(item._id)}>Delete</button>
                    <Link to={'/Update/'+item._id}>Update</Link>
                </li>
            </ul>
                )
            }

        </div>


    )
}
export default Product;