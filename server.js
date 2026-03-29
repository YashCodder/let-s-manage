const express = require("express");
require("./db");
const app = express();
const cors = require("cors");

app.use(cors());

const User = require("./models/User");
app.use(express.json());

app.post("/users",async (req,res)=>{
    console.log("Body",req.body);
    const {name, email,role} = req.body;
    const user = await User.create({
        name,
        email,
        role
    });
    res.json(user);
});

app.get("/users",async(req,res)=>{
    const user = await User.find();
    res.json(user);
})

app.get("/users/:id",async(req,res)=>{
    const user = await User.findById(req.params.id);
    res.json(user);
})

app.delete("/users/:id",async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:"User deleted"});
})

function getProducts(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve([
                {id:1,name:"Tsirt"},
                {id:2,name:"Shoes"}
            ])
        },2000);
    })
}

app.get("/products",async (req,res)=>{
    const data = await getProducts();
    res.json(data);
})

function getStatus(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(
                {status:"Running",
                time: new Date().toLocaleTimeString()
            });
        },1000);
    })
}

app.get("/search",(req,res)=>{
    const name = req.query.name;
    res.send(`Searching For name ${name}`);
})

app.get("/product/:id", (req, res) => {
  res.send(`Product ID: ${req.params.id}`);
});

app.get("/api/status/",async(req,res)=>{
    const data3 = await getStatus();
    res.json(data3);
})

app.get("/",(req,res)=>{
    res.send("Home page");
})

app.get("/about",(req,res)=>{
    res.send("About page");
})

app.get("/contacts",(req,res)=>{
    res.json({email:"yash737raj@gmail.com"});
})


app.listen(2000,()=>{
    console.log("Listneing on port 2000");
})