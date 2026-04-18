// import connection from "../../../db/connectiondb.js"
//================get user=========================

import postModel from "../../../db/models/post.model.js"





// export const getpost = (req,res,next)=>{
//    connection .execute(`select * from postonline`,(err,result)=>{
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



// export const addpost = (req,res,next)=>{
// const {name,email,age}=req.body

// // connection.execute(`select email from posts where email ="${email}"`,(err,result)=>{
// // if(err){

// //    return res.status(400).json({msg:"query err",err})
// // }

// // if(result.length){
// //   return res.status(400).json({msg:"post already exist"})}


// // add post
//   const query =  `insert into posts (name,emai,age) values ("${name}","${email}","${age}")`
// connection.execute(query,(err,result)=>{
// if(err){
//    // if(err.errno ==1062){
//    //    return res.status(400).json({msg:"post already exist"})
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








// // // add post
// //   const query =  `insert into posts (name,emai,age) values ("${name}","${email}","${age}")`
// // connection.execute(query,(err,result)=>{
// // if(err){
// //    // if(err.errno ==1062){
// //    //    return res.status(400).json({msg:"post already exist"})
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






// export const updatepost =(req,res)=>{
//    const{age} = req.body
//    const{id} = req.parms
// connection.execute(`update posts set age = ${age} where id = ${id}`,(err,result)=>{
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







// //=====================get onepost withPosts================

// export const getOnepostWithposts =(req,res)=>{
//     connection.execute(`select posts.id as idpost,name,posts.title,posts.description from posts left joint posts on posts.id =posts.postId where posts.id =${req.parms.id}  `,(err,result)=>{
// if(err){
//     return res.json({msg:"query error",err})
// }
//     res.json({msg:"done"},result)

//     })
// }







export const getpost = async(req,res,next)=>{
// const posts =await postModel.findAll({ // select * from >> [] || [{},{}]
//    // attributes:[["name","postname"],"email"],
//    attributes:{exclude:["password"]},
//    where:{
//       id:req.query.id
//    }
//  const posts =await postModel.findOne({
//  where:  {name:"abdo"}
// const posts =await postModel.findByPk(req.query.id) 
const posts =await postModel.findAndCountAll({}) 

// res.status(200).json({msg:'done',posts})
res.status(200).json({msg:'done',count:posts.count,posts:posts.rows})

}

// create 
// bulk create 
// findorcreate

export const addpost = async(req,res,next)=>{
const{name,email,password,age}= req.body
// const post = await postModel.create({email,name,password,age})
// const post = await postModel.bulkCreate(req.body)
const post = await postModel.findOrCreate({
where:{name,email,password,age}
})
if(!post[1]){
res.status(201).json({msg:"post already exist",post})
}else{
   res.json({msg:"done",post:post[0]})
   }

res.status(201).json({msg:"done",post})
}










export const updatepost = async(req,res,next)=>{
const{age}= req.body
const{id}=req.params
const post = await userModel.update({age}, {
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










