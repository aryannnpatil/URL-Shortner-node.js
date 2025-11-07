const express=require("express")
const {handleUsersSignUP, handleUsersLogin}=require("../controllers/user")
const router=express.Router();

router.post("/",handleUsersSignUP)
router.post("/login",handleUsersLogin)

module.exports=router;