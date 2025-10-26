const foodModel=require('../models/food.model');
const storageServices =require('../services/storage.services');
const {v4:uuid} =require("uuid");

async function createFood(req,res){
 res.send("food is created");
 const fileUploadResult= await storageServices.uploadFile(req.file.buffer,uuid());
const foodItem= foodModel.create({
    name:req.body.name,
    description:req.body.description,
    image:fileUploadResult.url,
    foodPartner:req.foodPartner._id,
 });

}

async function getAllFood(req,res){
    const foodItems=await foodModel.find({foodPartner:req.foodPartner._id});
    res.json(foodItems);
}

module.exports={createFood,getAllFood};