const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/mernDB")
.then(()=> console.log("MongoDB Connect"))
.catch(err => console.log(err));