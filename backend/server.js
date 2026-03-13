const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/garbage")

const Bin = mongoose.model("Bin",{
    name:String,
    lat:Number,
    lng:Number,
    level:Number
})

app.get("/bins", async(req,res)=>{
    const bins = await Bin.find()
    res.json(bins)
})

app.post("/bins", async(req,res)=>{
    const bin = new Bin(req.body)
    await bin.save()
    res.json(bin)
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})