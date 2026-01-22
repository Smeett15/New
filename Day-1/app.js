const express = require("express")

const app= express()//server create kr chuke ho

app.listen(3000) // server ko start krta hai


app.get('/',(req,res) =>{
    res.send("Hello From Backend")
})