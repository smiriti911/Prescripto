import jwt from "jsonwebtoken";
import Doctor from "../models/DoctorSchema.js";
import User from "../models/UserSchema.js";

export const authenticate = async (req, res, next) => {
  //get token form headers
  
  const authtoken = req.headers.authorization;

  if (!authtoken || !authtoken.startsWith("Bearer")) {
    return res
      .status(401)
      .json({ sucess: false, message: "Unauthorized: No token provided" });
  }

  try {
    const token = authtoken.split(" ")[1];

    //verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    req.role = decoded.role;

    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Token has expired" });
    }

    return res
      .status(401).json({ success: false, message: "Unauthorized: Invalid token" });
  }
};


export const restrict= roles=> async (req, res, next) => {
  const userId = req.userId;

  let user;

  const patient= await User.findById(userId);
  const doctor= await Doctor.findById(userId);

  if(patient){
    user=patient;
  }
  
  if(doctor){
    user=doctor;
  }

  if(!roles.includes(user.role)){
     return res.status(401).json({success:false, message:"Unauthorized: Access is denied"});
  }

  next();
}