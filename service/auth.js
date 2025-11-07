// const sessionIdtoUserMap= new Map();

// function setUser(id,user){
//     sessionIdtoUserMap.set(id,user)
// }

// function getUser(id){
//     return sessionIdtoUserMap.get(id)
// }

// module.exports= {
//     setUser,
//     getUser
// }

const jwt=require("jsonwebtoken")
const secret="Aryan@2006"

function setUser(user){
    return jwt.sign({
        _id:user._id,
        email:user.email,
    },secret)
}



function getUser(token){
    if (!token) {
        return null
    }
    try {
        
        return jwt.verify(token,secret)
    } catch (error) {
        console.log(error);
        
    }
}

module.exports= {
    setUser,
    getUser
}