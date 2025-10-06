import db from "../db.js";
import { DataTypes } from "sequelize";

const doctorModel = db.define('Doctor',{
    id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
    name:{type:DataTypes.STRING,allowNull:false},
    email:{type:DataTypes.STRING,allowNull:false,unique:true},
    password:{type:DataTypes.STRING,allowNull:false},
    image:{type:DataTypes.STRING,allowNull:false},
    speciality:{type:DataTypes.STRING,allowNull:false},
    degree:{type:DataTypes.STRING,allowNull:false},
    experience:{type:DataTypes.STRING,allowNull:false},
    about:{type:DataTypes.STRING,allowNull:false},
    available:{type:DataTypes.BOOLEAN,allowNull:false,defaultValue:true},
    fees:{type:DataTypes.INTEGER,allowNull:false,validate:{min:300}},
    line1:{type:DataTypes.STRING,allowNull:false},
    line2:{type:DataTypes.STRING,allowNull:true},
    date:{type:DataTypes.DATE},
    slote_booked:{type:DataTypes.JSON,defaultValue:{}}
});

export default doctorModel;