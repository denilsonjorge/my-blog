import sequelize from "../../config/database.js";
import { DataTypes } from "sequelize";

const Comments = sequelize.define("comments", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    content: {
        type: DataTypes.STRING,
        allowNull: false
    },
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: "posts",
        //     key: "id"
        // },
        // onDelete: "CASCADE"
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: {
        //     model: "authors",
        //     key: "id"
        // },
        // onDelete: "CASCADE"
    },
    parentId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        // references: {
        //     model: "comments",
        //     key: "id"
        // },
        // onDelete: "CASCADE"
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Comments table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Comments table:", error);
// });

export default Comments;