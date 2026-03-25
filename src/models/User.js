import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";

const User = sequelize.define(
    "User",
    {
        user_id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        user_name:{
            type: DataTypes.STRING(255),
            allowNull: false,
        
        },
        user_email:{
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
        },
        password:{
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        user_role:{
            type: DataTypes.ENUM("user", "admin", "staff"),
            allowNull: false,
            defaultValue: "user"
        }
    },
    {
        tableName: "users",
        timestamps: true,
        indexes:[{unique:true, fields:["email"]}]
    }
);

export default User;