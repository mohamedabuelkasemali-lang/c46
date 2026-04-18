import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../connectiondb.js";
import postModel from "./post.model.js";




const userModel = sequelize.define("user",{
name:{
    type: DataTypes.STRING,
    allowNull:false
},
email:{
    type: DataTypes.STRING,
    allowNull:false
},
password:{
    type: DataTypes.STRING,
    allowNull:false
},
age :{
type: DataTypes.STRING,
    allowNull:false
}
},{
timestamps:true,
// freezeTableName:true

})




export default  userModel