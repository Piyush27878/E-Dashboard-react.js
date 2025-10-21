import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
    const auth = localStorage.getItem('user');
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem('user');
        navigate("/signup"); // Redirect after logout
    };

    return (
        <div>
            <ul className="nav-ul">
                {
                    auth ? (
                        <>
                            <li><Link to="/Product">Product</Link></li>
                            <li><Link to="/Add">Add Product</Link></li>
                            {/* <li><Link to="/Update">Update Product</Link></li> */}
                            <li><Link to="/Profile">Profile</Link></li>
                            <li><Link onClick={logout} to="/Signup">Logout ({JSON.parse(auth).name})</Link></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/">Login</Link></li>
                            <li><Link to="/Signup">Signup</Link></li>
                        </>
                    )
                }
            </ul>
        </div>
    );
};

export default Nav;
