const express=require('express');
const router=express.Router();
const foodController=require('../controllers/food.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const multer =require('multer');

const upload=multer({
    storage:multer.memoryStorage(),
});
//post method prefix: /api/food/
router.post('/',authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood);
router.get('/',authMiddleware.authUserMiddleware,foodController.getAllFood);

module.exports=router;