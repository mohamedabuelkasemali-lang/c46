import { Sequelize } from 'sequelize'






export const sequelize =new Sequelize("seqlizeonline","root","",{
    host:"localhost",
    dialect:"mysql"
})


const connectiondb= async ()=> {
return await sequelize.sync({alter:true, force:false
    
}).then(()=>{
    console.log("connection db intilized succesfully");  
}).catch(err =>{
    console.log({msg:"connection db fail",err});
    
})
}
export default connectiondb














// import mysql from'mysql2'


// const connection = mysql.createConnection({
//  host: 'localhost', //127.0.0.1
//   user: 'root',
//   password:"",
//   database: 'nodeonline'

// })
// connection.connect((err)=>{
// if(err){
//     console.log(err)
// }
// else{
//     console.log("db connected succesfully");
    
// }
// })

// export default connection










