import { DataTypes } from "sequelize";
import { sequelize } from "../database/database.js";

export const pokemon = sequelize.define('pokemon', {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    //     //numero unico de coljuegos
    Nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    //     //NUMEROS SERILES DE LA RULETA
    N_serial: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    //     imgenes de  los pokemones


   codigo_postal: {
    type: DataTypes.ENUM(
        '190001', // Urbano - Límite Urbano / Cl 32 N y 36 N
        '190002', // Urbano - Cl 32 N y 36 N / Cl 5- Tv 9 N- Cl 7N
        '190003', // Urbano - Tv 9 N y Cl 7 N / Límite Urbano
        '190004', // Urbano - Kr 48A / Kr 8E
        '190007', // Rural  - Municipio Cajibío / Río Cauca
        '190008', // Rural  - Mpio. Cajibío y Totoro / Vía Popayán-Las Piedras
        '190009', // Rural  - Vía las Piedras / Municipio Puracé
        '190017', // Rural  - Vía Popayán-Las Piedras / Municipio Puracé
        '190018'  // Rural  - Río Cauca / Mpio. el Tambo y Timbío
    ),
    allowNull: false,
},
    hora: {
        type: DataTypes.DATE,
        allowNull: false
    },
    // DATOS DE IMG
    foto_del_monumento: {
        type: DataTypes.BLOB('long'),
        allowNull: false
    },
    foto_del_monumento2: {
        type: DataTypes.BLOB('long'),
        allowNull: false
    },
   
},
    {
        timestamps: false,
    })

