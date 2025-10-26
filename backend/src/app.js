//app.js is created for server creation
const express=require('express');
const cookieParser=require('cookie-parser');
const cors=require('cors');
const authRoutes=require('./routes/auth.routes');
const foodRoutes=require('./routes/food.routes');

//create server
const app=express();
//to store data at cookie with the help of cookie-parser
app.use(cookieParser())
//for understanding the frontend side req at serverside
app.use(express.json());
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))

app.use('/api/auth',authRoutes);
app.use('/api/food',foodRoutes);

module.exports=app;