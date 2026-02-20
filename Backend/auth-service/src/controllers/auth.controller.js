const {loginUser} = require("../services/auth.service");
const jwt = require("jsonwebtoken");

const login = async (req,res) =>{
  try{
    const {email,password} = req.body;
    if(!email || !password){
      return res.status(400).json({message:"Email and password are required"});
    }

    const user = await loginUser (email,password);
    if(!user){
      return res.status(401).json({message:"Invalid email or password"});
    }

  if(user.status !== "ACTIVE"){
    return res.status(403).json({message:"Account is not active yet"});
  }

  const token = jwt.sign(
    {id:user.id,email:user.email, name:user.name},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  );
  
  res.cookie("token",token,{
    httpOnly:true,
    sameSite:"strict",
    secure:false,
  })
  res.json({
    message:"Login successful",
    user:{
      id:user.id,
      email:user.email,
      name:user.name,
    },
  });

  }catch(error){
    res.status(500).json({message:"Internal Server Error"});
  }
}


const logout = (req,res) =>{
  res.clearCookie("token",{
    httpOnly:true,
    sameSite:"strict",
    secure:false,
  });
  return res.status(200).json({message:"Logout successful"});
  }

module.exports={login , logout};