const express = require('express');
const app = express();
const PORT = 3000;
const data ={
     products:[
        {Id:12,name:"Lenovo Legion 10", category:"Electronics",price: "65,000.00", quantity:"120",seller:"ID Shop"},
        {Id:14,name:"IPhone 15 Pro", category:"Electronics",price: "78,999.00", quantity:"87",seller:"DC Electronics"},
        {Id:29,name:"Kiowa Rice Cooker 10", category:"Home Appliances",price: "450.00", quantity:"45",seller:" AI Store"},
        {Id:70,name:"JBL Speaker", category:"Electronics",price: "10,000.00", quantity:"70",seller:"AI Store"},
        {Id:24,name:"Standard Iron", category:"Home Appliances",price: "185.00", quantity:"28",seller:"XYZ Shop"},
        {Id:30,name:"Coxia Smart TV", category:"Electronics",price: "25,000.00", quantity:"50",seller:"JD Shop"},
        {Id:16,name:"Johnson Baby Bath Soap", category:"Skin Care",price: "75.00", quantity:"28",seller:"IA Shop"},
        {Id:59,name:"Poco F6 Pro", category:"Electronics",price: "20,500.00", quantity:"50",seller:"DC Electronics"},
        {Id:31,name:"Bench Polo Shirt", category:"Mens Wear",price: "798.99", quantity:"100",seller:"Bench Official"},
     ]
};

app.use(exprees.json());


app.get('/', (req, res) => {
  res.send('Welcome to my server!');
});

app.get("/Developer", (req, res) => {
  res.status(200).json({ developer: "Barcoma Marjhon", Program: BSIT })
});

app.get("/prodect", (req, res) => {
  res.status(200).json(data.product);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});