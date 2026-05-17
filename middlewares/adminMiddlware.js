const jwt = require('jsonwebtoken')

const adminMiddleware = (req,res,next)=>{
    console.log('Inside Admin Authentcation');
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    if(token){
        try {
            const jwtResponse = jwt.verify(token,process.env.JWTSECRET)
            console.log(jwtResponse)
            req.payload = jwtResponse.email
            next()
        } catch (error) {
            res.status(401).json("Invalid Token")
        }

    }else{
        res.status(409).json("Authorization failed")
    }
    
    
}

module.exports = adminMiddleware