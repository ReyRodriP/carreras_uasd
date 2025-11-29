import { DataTypes } from "sequelize";
import sequelize from "../database/connection.js";

export const User = sequelize.define(
    'User',
    {
        userId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {type: DataTypes.STRING, allowNull: false},
        lastname: {type: DataTypes.STRING, allowNull: false},
        email: {type: DataTypes.STRING, unique: true, allowNull: false},
        password: {type: DataTypes.STRING, allowNull: false},
        credential: {type: DataTypes.STRING, allowNull: false},
        status: {type: DataTypes.BOOLEAN, allowNull: false}
    }
)