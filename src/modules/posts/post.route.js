import { Router } from "express"
import {addpost,  getpost, updatepost } from "./post.controller.js"
// import { emailExist } from "../../middleware/emailexist.js"

const router = Router()


// router.route("/").get(getpost).post(addpost).

// router.route("/:id").patch(updatepost)


// router.get("/:id/posts",getOnepostWithposts)


// router.get("/",getpost)
//     // (req,res,next)=>{
//     // res.send("posts")
// // }
// router.post("/",addpost)
// router.post("/",emailExist,addpost)
// router.get("/:id/posts",getOnepostWithposts)




router.get("/",getpost)
router.post("/",addpost)
router.patch("/:id",updatepost)
// router.delete("/:id",deletepost)











export default router





