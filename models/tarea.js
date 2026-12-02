var sequelize = require("sequelize");

module.exports = (conexion) => {
    const tareaSchema = conexion.define("tarea", {
        idTarea: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreTarea: {
            type: sequelize.STRING(150),
            allowNull: false
        },
        descripcion: {
            type: sequelize.TEXT,
            allowNull: true
        },
        fechaLimite: {
            type: sequelize.DATEONLY,
            allowNull: true
        },
        completada: {
            type: sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: false
        },
        idMateria: {
            type: sequelize.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "tareas",
        timestamps: false
    });
    return tareaSchema;
};
