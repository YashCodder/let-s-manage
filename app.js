const http = require("http");

function getProducts(){
    return new Promise((resolve) =>{
        setTimeout(() =>{
            resolve([
                {id:1,name:"Yash"},
                {id:2,role:"Developerrrr"}
            ])
        },1000);
    })
}

function getUserData(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve(
                {name: "Yash", premium: true}
            );
        }, 2000);
    })
}

const server = http.createServer(async (req,res)=>{
    if(req.url === "/"){
        res.end("Home Page");
    }else if(req.url === "/about"){
        res.end("About Page");
    }else if(req.url === "/contact"){
        res.setHeader("Content-Type","application/json");
        res.end(JSON.stringify({email:"yash737raj@gmail.com"}));
    }else if(req.url === "/user"){
        res.setHeader("Content-Type","application/json");
        const data1 = await getUserData();
        res.end(JSON.stringify(data1));

    }else if(req.url === "/products"){
        res.setHeader("Content-Type","application/json");
        const data = await getProducts();
        res.end(JSON.stringify(data));
    }
    else if(req.url === "/api/status"){
        res.setHeader("Content-Type","application/json");
        res.end(JSON.stringify({
            status:"Server is running",
            time:new Date().toLocaleTimeString()
        }))
    }
    else{
        res.end("404 Not found");
    }
});

server.listen(3000,()=>{
    console.log("Server connected to port 3000");
});

console.log("Start");

setTimeout(()=>{
    console.log("Async Task");
},1);

console.log("End");