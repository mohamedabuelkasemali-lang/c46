// import connection from "../../../db/connectiondb.js"
//================get user=========================

import userModel from "../../../db/models/user.model.js"





// export const getUser = (req,res,next)=>{
//    connection .execute(`select * from useronline`,(err,result)=>{
//     if(err){
//  return res.status(400).json({msg:"query err",err})
// }
// else{
//     console.log(result); // []
//     if(!result.length){
// return res.status(400).json({msg:"query err",err})

//     }
//    return res.status(200).json({result})

// }

//    })

// }



// export const addUser = (req,res,next)=>{
// const {name,email,age}=req.body

// // connection.execute(`select email from users where email ="${email}"`,(err,result)=>{
// // if(err){

// //    return res.status(400).json({msg:"query err",err})
// // }

// // if(result.length){
// //   return res.status(400).json({msg:"user already exist"})}


// // add user
//   const query =  `insert into users (name,emai,age) values ("${name}","${email}","${age}")`
// connection.execute(query,(err,result)=>{
// if(err){
//    // if(err.errno ==1062){
//    //    return res.status(400).json({msg:"user already exist"})
//    // }   that error show in db and we
//  return res.status(400).json({msg:"query err",err})}
// else{
//     console.log(result);  }     // return object

// if(!result.affectedRows){
// return res.status(400).json({msg:"query err",err})}
// else{
//    return res.status(200).json({result})

// }

// })

// }








// // // add user
// //   const query =  `insert into users (name,emai,age) values ("${name}","${email}","${age}")`
// // connection.execute(query,(err,result)=>{
// // if(err){
// //    // if(err.errno ==1062){
// //    //    return res.status(400).json({msg:"user already exist"})
// //    // }   that error show in db and we
// //  return res.status(400).json({msg:"query err",err})}
// // else{
// //     console.log(result);  }     // return object

// // if(!result.affectedRows){
// // return res.status(400).json({msg:"query err",err})}
// // else{
// //    return res.status(200).json({result})

// // }

// // })

// // }






// export const updateUser =(req,res)=>{
//    const{age} = req.body
//    const{id} = req.parms
// connection.execute(`update users set age = ${age} where id = ${id}`,(err,result)=>{
// if (err){
//    return res.status(400).json({msg:"query err",err})
// }
// // else {
// //    console.log(result);
// //    }

// if(!result.affectedRows){
// return res.status(400).json({msg:"query err",err})}
// else{
//    return res.status(200).json({result})

// }

   
// })}







// //=====================get oneuser withPosts================

// export const getOneUserWithposts =(req,res)=>{
//     connection.execute(`select users.id as idUser,name,posts.title,posts.description from users left joint posts on users.id =posts.userId where users.id =${req.parms.id}  `,(err,result)=>{
// if(err){
//     return res.json({msg:"query error",err})
// }
//     res.json({msg:"done"},result)

//     })
// }







export const getUser = async(req,res,next)=>{
// const users =await userModel.findAll({ // select * from >> [] || [{},{}]
//    // attributes:[["name","username"],"email"],
//    attributes:{exclude:["password"]},
//    where:{
//       id:req.query.id
//    }
//  const users =await userModel.findOne({
//  where:  {name:"abdo"}
// const users =await userModel.findByPk(req.query.id) 
const users =await userModel.findAndCountAll({}) 

// res.status(200).json({msg:'done',users})
res.status(200).json({msg:'done',count:users.count,users:users.rows})

}

// create 
// bulk create 
// findorcreate

export const addUser = async(req,res,next)=>{
const{name,email,password,age}= req.body
// const user = await userModel.create({email,name,password,age})
// const user = await userModel.bulkCreate(req.body)
const user = await userModel.findOrCreate({
where:{name,email,password,age}
})
if(!user[1]){
res.status(201).json({msg:"user already exist",user})
}else{
   res.json({msg:"done",user:user[0]})
   }

res.status(201).json({msg:"done",user})
}










export const updateUser = async(req,res,next)=>{
const{age}= req.body
const{id}=req.params
const user = await userModel.update({age}, {
   where:{
      id
   }
})
if(!user[0]){
   return res.status(404).json({msg:"user not found"})
}


res.status(201).json({msg:"done"})
}









export const deleteUser = async(req,res,next)=>{
// const{age}= req.body
const{id}=req.params
const user = await userModel.destroy({
   where:{
      id
   }
})
if(!user){
   return res.status(404).json({msg:"user not found"})
}


res.status(201).json({msg:"done", user})
}










