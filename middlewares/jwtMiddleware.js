const jwt = require('jsonwebtoken')
const jwtMiddleware = (req,res,next)=>{
    console.log("Inside jwtMiddleware");
    //logic to verify token
    //get token - req header
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
     //verify token
    //const jwtResponse = jwt.verify(token,process.env.JWTSECRET)
   //console.log(jwtResponse);
  
}

module.exports = jwtMiddleware
