import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Nav from './Components/nav';
import Footer from './Components/Footer';
import Signup from './Components/Signup';
import Private from './Components/Private';
import Login from './Components/Login';
import AddProduct from'./Components/AddProduct';
import Product from './Components/Product';
import UpdateProduct from './Components/UpdateProduct';
import Profile from './Components/Profile';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Nav/>
     <Routes>

      <Route element ={<Private />} >
      <Route path='/Product'element={<Product/>}/>
      <Route path='/Add'element={<AddProduct/>}/>
      <Route path='/Update/:id'element={<UpdateProduct/>}/>
      <Route path='/Logout'element={<h1>Logout</h1>}/>
      <Route path='/Profile'element={<Profile/>}/>
      </Route>
      
      <Route path='/Signup'element={<Signup />}/>
      <Route path='/'element={<Login />}/>

     </Routes>
     <Footer />
     </BrowserRouter>
    </div>
    
  );
}

export default App;
