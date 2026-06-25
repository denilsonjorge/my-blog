import sequelize from "../../config/database.js";
import { DataTypes } from "sequelize";

const Posts = sequelize.define("posts", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
    ,
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("draft", "published"),
        defaultValue: "draft",
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Posts table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Posts table:", error);
// });
    
const Post_Tags = sequelize.define("Post_Tags", {
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tagId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}).sync()
// .sync({ force: true }).then(() => {
//     console.log("Post_Tags table created successfully.");
// }).catch((error) => {
//     console.error("Error creating Post_Tags table:", error);
// });

export { Posts, Post_Tags };