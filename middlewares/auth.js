const { getUser } = require("../service/auth");



// function checkForAuthentication(req,res,next) {
//     const tokenCookie= req.cookies?.token
//     if (!tokenCookie) {
//         return next()
//     }

//     const token=tokenCookie
//     const user=getUser(token)

//     req.user=user;
//     return next();
// }

// function restrictTo(roles= []) {
//     return function(req,res,next){
//         if (!req.user) {
//             return res.redirect("/login")
//         }
//         if (!roles.includes(req.user.role)) {
//             return res.end("unauthorized")
//         }
//     }
// }

async function restrictToLoggedinUserOnly(req,res,next) {
    const userUid=req.headers["Authorization"];


    if (!userUid) {
        return res.redirect("/login")
    }
    const token=userUid.split('Bearer ')[1]
    const user = getUser(token);

    if (!user) {
        return res.redirect("/login")
    }

    req.user=user;
    next();
}

// async function checkAuth(req,res,next) {
//     const userUid=req.headers["authorization"]
//     const token = userUid.split('Bearer ')[1]
//     const user=getUser(token)

//     req.user=user;
//     next();
// }



async function checkAuth(req, res, next) {
  try {
    const token = req.cookies?.uid;
    if (!token) {
      req.user = null;
      return next();
    }

    const user = getUser(token);
    if (!user) {
      req.user = null;
      return next();
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    req.user = null;
    next();
  }
}

function restrictToLoggedinUserOnly(req, res, next) {
  if (!req.user) {
    return res.redirect("/login");
  }
  next();
}


module.exports={
    // checkForAuthentication,
    // restrictTo

    restrictToLoggedinUserOnly,
    checkAuth
 }