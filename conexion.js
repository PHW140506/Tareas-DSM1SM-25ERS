var { Sequelize } = require("sequelize");
var materiaModelo = require("./models/materia");
var tareaModelo = require("./models/tarea");

/*
// Conexion local
const conexion = new Sequelize("tareasDSM", "root", "bps140506#", {
  host: "localhost",
  port: "3306",
  dialect: "mysql",
  logging: false,
});
*/

// Conexion con TiDB Cloud
const conexion = new Sequelize("tareasDSM", "Qj3BCjM4ckwvzLc.root", "nJZIXHB5gG74zL6S", {
  host: "gateway01.us-west-2.prod.aws.tidbcloud.com",
  port: "4000",
  dialect: "mysql",
  logging: false,
  dialectOptions: {
    ssl: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: true,
    },
  },
});

const materia = materiaModelo(conexion);
const tarea = tareaModelo(conexion);

// Una materia puede tener muchas tareas
materia.hasMany(tarea, { foreignKey: "idMateria", onDelete: "CASCADE" });
tarea.belongsTo(materia, { foreignKey: "idMateria" });

conexion
  .sync({ force: false })
  .then(() => {
    console.log("Conexion exitosa a la base de datos. Tareas DSM1SM-25ERS");
  })
  .catch((e) => {
    console.log("Error en la conexion con la base de datos: " + e);
  });

module.exports = {
  conexion,
  materia,
  tarea,
};