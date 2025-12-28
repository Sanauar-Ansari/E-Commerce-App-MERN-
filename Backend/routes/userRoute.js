import  express from "express";
import { signup ,signin,logout} from "../controllers/userController.js";
import { checkAuhentication } from "../middlewares/authMiddleware.js";
const router=express.Router();

router.post("/signup",signup);
router.post("/signin",signin);
router.post("/logout",logout);
router.get("/check-auth",checkAuhentication,(req,res)=>{
    res.status(200).json({
        success:true,
        user:req.user
    })

});




export default router;