const foodPartnerModel=require("../models/foodpartner.model");
const jwt =require('jsonwebtoken');

async function authFoodPartnerMiddleware(req,res,next){
 const token=req.cookies.token;
 if(!token){
   return res.status(401).json({message:"Please login frist"});
 }
 try{
  const decoded=jwt.verify(token,process.env.JWT_SECRATE_KEY);//it returns token if it is successsfully verified.if not then it returns error to catch
  const foodPartner=await foodPartnerModel.findById(decoded.id);
  req.foodPartner=foodPartner;
  next();

 }catch(err){
  return res.status(401).json({message:"Invalid token"});
 }
}
async function authUserMiddleware(req,res,next){
 const token=req.cookies.token;
 if(!token){
   return res.status(401).json({message:"Please login first"});
 }
 try{
  const decoded=jwt.verify(token,process.env.JWT_SECRATE_KEY);
  const user=await userModel.findById(decoded.id);
  req.user=user;
  next();

 }catch(err){
  return res.status(401).json({message:"Invalid token"});
 }
}

module.exports={authFoodPartnerMiddleware,authUserMiddleware};