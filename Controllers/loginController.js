const express=require("express")
const { validationResult } = require("express-validator");
const login=async (req,res,next)=>{
    
    try{
        const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
        
      status: "failed",
      errors: errors.array()
    });
  }
    res.json(req.body)
}
    catch(error)
    {
        res.send(error)
    }


}
module.exports=login