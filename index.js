import express from "express";
const app=express();
app.use(express.json());
app.get("/",(req,res)=>{
res.send("hello from node js");
});
app.listen(3000);
console.log("http://localhost:3000");
