import { DataTypes } from "sequelize";
import db from "../db.js";


const appointmentModel = db.define('Appointment',{
    id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
    userId:{type:DataTypes.INTEGER,references:{model:db.models.User,key:'id'}},
    docId:{type:DataTypes.INTEGER,references:{model:db.models.Doctor,key:'id'}},
    sloteDate:{type:DataTypes.DATE,allowNull:false},
    sloteTime:{type:DataTypes.TIME,allowNull:false},
    amount:{type:DataTypes.INTEGER,allowNull:false},
    date:{type:DataTypes.DATE,defaultValue:DataTypes.NOW},
    cancelled:{type:DataTypes.BOOLEAN,defaultValue:false},
    payment:{type:DataTypes.BOOLEAN,defaultValue:false},
    isCompleted:{type:DataTypes.BOOLEAN,defaultValue:false}
    
});

export default appointmentModel;