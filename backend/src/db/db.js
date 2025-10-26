const mongoose =require('mongoose');

function connectionDB(){
    mongoose.connect(process.env.DB_URI,)
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });
}
module.exports=connectionDB;