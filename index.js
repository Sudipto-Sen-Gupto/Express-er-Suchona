const express=require('express');
const app=express();
const port=3000;
const phone=require('./mobile.json')
app.get('/',(req,res)=>{
    res.send("I am gaurav sen gupto .I had completed my graduation from Rabindra Maitree University. I am too enthusiast to explore new thing.My dream to become a very well web developer and simultaneously i want to learn cyber security")
})

app.get('/parth',(req,res)=>{
    res.send("Kualalampur is the capital of malaysia. Kathmundu is a capital of nepal. Thimpu is a capital of bhutan")
})
app.get('/phones',(req,res)=>{
       res.send(phone)
})
app.get('/phones/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const ph=phone.find(f=>f.id===id)
    res.send(ph || {})
})
app.listen(port,()=>{
    console.log(`Port moves to ${port}`);
})