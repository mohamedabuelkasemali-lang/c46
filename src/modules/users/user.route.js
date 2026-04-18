import { Router } from "express"
import {addUser, deleteUser, getUser, updateUser } from "./user.controller.js"
import { emailExist } from "../../middleware/emailexist.js"

const router = Router()


// router.route("/").get(getUser).post(addUser).

// router.route("/:id").patch(updateUser)


// router.get("/:id/posts",getOneUserWithposts)


// router.get("/",getUser)
//     // (req,res,next)=>{
//     // res.send("users")
// // }
// router.post("/",addUser)
// router.post("/",emailExist,addUser)
// router.get("/:id/posts",getOneUserWithposts)




router.get("/",getUser)
router.post("/",addUser)
router.patch("/:id",updateUser)
router.delete("/:id",deleteUser)











export default router





