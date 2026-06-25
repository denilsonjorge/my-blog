import { Sequelize } from "sequelize";
import { config } from "dotenv";

config();

const sequelize=new Sequelize(
    process.env.DATABASE_NAME,
    process.env.DATABASE_USER,
    process.env.DATABASE_PASS,{
        dialect: "mysql",
        host:process.env.DATABASE_HOST
    }
);

try {
    sequelize.authenticate();
    console.log("database is connected!");
} catch (error) {
    console.log("error connect database:",error)
}

export default sequelize;