const express= require('express');
const cors = require('cors');
require('./Db/config');
const User = require("./Db/user");
const Product = require("./Db/Product");
const  Profile = require("./Db/Profile");

const  app = express();
app.use(express.json());
app.use(cors());

app.post("/register", async(req,resp)=>{
    let Users= new User(req.body);
    let result =  await Users.save();
    resp.send(result);
})

app.post("/login",async(req,resp)=>{
    if(req.body.pass && req.body.phone){
         let user = await User.findOne(req.body).select("-pass");
    if(user){
        resp.send(user)
    }else{
        resp.status(404).json({ error: "User not found" });
    }
    }else{
        resp.status(404).json({ error: "User not found" });
    }
    
})
app.post("/add-product",async(req,resp)=>{
    let product = new Product(req.body);
    let result = await product.save();
    resp.send(result)
})
app.get("/list-product",async(req,resp)=>{
    let list = await Product.find();
    if(list.length > 0){
        resp.send(list)
    }else{
        resp.send({result:"no list found"})
    }
})

app.delete("/product/:id", async (req, res) => {
  let result = await Product.deleteOne({ _id: req.params.id });
  result.deletedCount > 0
    ? res.json({ success: true })
    : res.status(404).json({ success: false });
});

app.get("/product/:id",async(req,resp)=>{
    let result = await Product.findOne({_id: req.params.id})
    if(result){
        resp.send(result)
    }else{
        resp.send({result: "no recoed found"})
    }
})

app.put("/product/:id",async(req,resp)=>{
    let result = await Product.updateOne(
        {_id : req.params.id},

        {
            $set : req.body
        }
    )
    resp.send(result)
});


app.post("/Profile",async(req,resp)=>{
    let dataProfile = new Profile(req.body);
    let result = await dataProfile.save();
    resp.send(result);
})
app.listen(5000)