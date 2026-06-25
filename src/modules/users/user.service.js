import sequelize from "../../config/database.js";
import { DataTypes } from "sequelize";

const Users = sequelize.define("user", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
    ,
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM("admin","author", "reader"),
        defaultValue: "reader"
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Users table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Users table:", error);
// });

export default Users;