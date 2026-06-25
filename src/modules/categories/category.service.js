import sequelize from "../../config/database.js";
import { DataTypes } from "sequelize";

const Categories = sequelize.define("category", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Categories table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Categories table:", error);
// });

const Tags = sequelize.define("tag", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Tags table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Tags table:", error);
// });;

export { Categories, Tags };
