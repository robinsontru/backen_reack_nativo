import dotenv from 'dotenv';
dotenv.config();
import { Sequelize } from "sequelize";


//* conxion con render*****
 export const sequelize = new Sequelize({
  database: process.env.DATABASE_DATABASE,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  host: process.env.DATABASE_HOST,
  dialect: 'postgres',
  dialectOptions: {
    ssl: true,
  },
  logging: false, // Set to strue if you want to see SQL queries in logs
});

//  *******conexion con vercel****

// export const sequelize = new Sequelize({
//   dialect: 'postgres',
//   host: process.env.DATABASE_HOST,
//   port: 5432,
//   database: process.env.DATABASE_DATABASE,
//   username: process.env.DATABASE_USERNAME,
//   password: process.env.DATABASE_PASSWORD,
//   dialectOptions: {
//     ssl: {
//       require: true,
//       rejectUnauthorized: false
//     }
//   }
// });




// ************conexion con postgrest local***********
// export const sequelize = new Sequelize(
//   'movil', 'postgres', 'root', {
//   host: 'localhost',
//   dialect: 'postgres',
//   port:5433
// });

