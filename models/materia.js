var sequelize = require("sequelize");

module.exports = (conexion) => {
    const materiaSchema = conexion.define("materia", {
        idMateria: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreMateria: {
            type: sequelize.STRING(100),
            allowNull: false
        }
    }, {
        tableName: "materias",
        timestamps: false
    });
    return materiaSchema;
};
