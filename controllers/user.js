const {v4: uuidv4}= require("uuid")
const {setUser,getUser}= require("../service/auth.js")
const User=require("../models/user")
async function handleUsersSignUP(req,res) {
    const{username,email,password}= req.body;
    await User.create({
        username,
        email,
        password,
    });
    return res.redirect("/")
};



async function handleUsersLogin(req,res) {
    const{email,password}= req.body;
    const user=await User.findOne({email,password});
    if (!user) {
        return res.render("login",{
            error:"Invalid Email OR Passsword"
        })
    }

    const token=setUser(user)
    res.cookie("uid",token )
    return res.redirect("/")
};


module.exports={
 handleUsersSignUP,   
 handleUsersLogin,   
}