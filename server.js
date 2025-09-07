const express = require("express")
const app = express()
const userRouter = require("./routes/users")

app.use("/users", userRouter)

//app.get("/", (req, res) =>{
//  console.log("here")
//  res.send("hi")
//})

//app.get("/users", (req, res) =>{
//    res.send("User List")
//})

//app.get("/users/new", (req, res)=>{
//    res.send("new user")
//})

//app.get("/updates/new", (req, res)=>{
//    res.send("new updates")
//})
app.listen(3000)