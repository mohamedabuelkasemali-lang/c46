import express from 'express';
import userRouter from "./src/modules/users/user.route.js";
import postsRouter from './src/modules/posts/post.route.js';
import connectiondb from './db/connectiondb.js';
// import connection from './db/connectiondb.js';


const app = express();
const port = 3000;
app.use(express.json())
connectiondb()
// Routes
app.use("/posts",postsRouter)
app.use(userRouter);



// app.use("*",(req,res,next)=>{
//     res.status(404).json("404 not found")
// })

// app.get("/", (req, res) => {
//     res.send("Hello World!");
// });

// Start server
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});








