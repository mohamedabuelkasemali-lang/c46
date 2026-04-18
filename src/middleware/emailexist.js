// import connection from "../../db/connectiondb.js"

export const emailExist = (req,res,next)=>{
    const {email}= req.body
connection.execute(`select email from users where email ="${email}"`,(err,result)=>{
if(err){

   return res.status(400).json({msg:"query err",err})
}

if(result.length){
  return res.status(400).json({msg:"user already exist"})}
next()

})

}