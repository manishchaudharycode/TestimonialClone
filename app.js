import express from "express";


export const app = express()

app.use(express.json())

app.get('/', async(req, res) =>{
    res.json({
        message:"server healthy"
    })
})