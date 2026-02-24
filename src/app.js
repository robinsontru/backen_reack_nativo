import express from "express";
const app=express()
app.use(express.json())

// impor de cookis
import cookieParser from "cookie-parser";
app.use(cookieParser());
//ruta de el registro
import registroroute from "./router/registro.route.js";
app.use('/api',registroroute)

//ruta de la maquina
// import maquinarouters from "./router/maquinarouters.js";
// app.use('/api',maquinarouters)

// //ruta de la maquina
// import maquinas_poker from "./router/maquina_POKER_router.js";
// app.use('/api',maquinas_poker)


// import maquinas_ainsword from "./router/maquina_ainsword.route.js";
// app.use('/api',maquinas_ainsword)

// //ruta de la ruleta
// import ruletaroute from "./router/ruletarouter.js";
// app.use('/api',ruletaroute)

//ruta de el login
import loginrouterroute from "./router/login.route.js";
app.use('/api',loginrouterroute)

//ruta de restablecer pasword
import contraseñaroute from "./router/recuperar_contraseña.route.js";
app.use('/api',contraseñaroute)

export default app;