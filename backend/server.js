//start server
require('dotenv').config();
try{
const app =require('./src/app');
const connectionDB=require('./src/db/db');

connectionDB();
app.listen(3000,()=>{
    console.log("Server is running at port 3000");
});} catch (error) {
    console.error('Error starting server:', error);
}