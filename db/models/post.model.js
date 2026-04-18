import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../connectiondb.js";
import userModel from "./user.model.js";




const postModel = sequelize.define("post",{
title:{
    type: DataTypes.STRING,
    allowNull:false
},
description:{
    type: DataTypes.STRING,
    allowNull:false
},
price:{
    type: DataTypes.STRING,
    allowNull:false
},

},{
timestamps:true,
// freezeTableName:true

})


postModel.belongsTo(userModel,{
    onDelete :"CASCADE",
    onUpdate :"CASCADE"
})
userModel.hasMany(postModel)

export default  postModel