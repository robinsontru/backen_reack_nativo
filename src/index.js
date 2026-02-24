import app from './app.js';
import { sequelize } from "./database/database.js";
import './model/usuariosMODEL.js'
import './model/pokemon_model.js'
// import './model/ruletasMODEL.js'
// import  './model/maquinaspoker_MODEL.js'
// import './model/maquinasAINSWORD_MODEL.js'

// import { PORT } from "./config/config.js";
async function main() {
    try{
    await sequelize.sync({force:true})
    app.listen(4000)
    console.log('el puerto esta escuchando http://localhost:4000/');

} catch (error) {
    console.log("Unable to connect to the database: ", error);
}
}
main()