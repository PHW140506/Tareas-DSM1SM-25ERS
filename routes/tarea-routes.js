var router = require('express').Router()
var { tarea, materia } = require('../conexion')

// Ruta raiz
router.get('/', (req, res) => {
    res.render('pages/index')
})

// ==================== RUTAS DE MATERIAS ====================

// Abrir vista para listar y crear materias
router.get('/materias', (req, res) => {
    materia.findAll({ order: [['idMateria', 'ASC']] })
    .then((materias) => {
        res.render('pages/materias', { materias })
    })
    .catch((e) => {
        console.log('Error al consultar materias: ' + e)
    })
})

// Guardar nueva materia
router.post('/guardarMateria', (req, res) => {
    const nuevaMateria = {
        nombreMateria: req.body.nombreMateria.trim()
    }
    materia.create(nuevaMateria)
    .then(() => {
        console.log('Materia creada correctamente')
        const origen = req.body.origen || '/listarTareas'
        res.redirect(origen)
    })
    .catch((e) => {
        console.log('Error al insertar materia: ' + e)
    })
})

// Eliminar materia
router.get('/eliminarMateria/:idMateria', (req, res) => {
    materia.destroy({
        where: {
            idMateria: req.params.idMateria
        }
    })
    .then(() => {
        console.log('Materia eliminada exitosamente')
        res.redirect('/materias')
    })
    .catch((e) => {
        console.log('No fue posible eliminar la materia: ' + e)
        res.redirect('/materias')
    })
})

// ==================== RUTAS DE TAREAS ====================

// Abrir pagina de insertar tarea
router.get('/insertarTarea', (req, res) => {
    materia.findAll({ order: [['nombreMateria', 'ASC']] })
    .then((materias) => {
        res.render('pages/insertarTarea', {
            materias,
            idMateriaSeleccionada: req.query.idMateria || ''
        })
    })
    .catch((e) => {
        console.log('Error al cargar formulario: ' + e)
    })
})

// Guardar una tarea nueva
router.post('/guardarTarea', (req, res) => {
    const nuevaTarea = {
        nombreTarea: req.body.nombreTarea,
        descripcion: req.body.descripcion,
        fechaLimite: req.body.fechaLimite || null,
        idMateria: req.body.idMateria
    }
    tarea.create(nuevaTarea)
    .then(() => {
        console.log('Se ha insertado correctamente la nueva tarea')
        res.redirect('/listarTareas')
    })
    .catch((e) => {
        console.log('Error al insertar tarea nueva: ' + e)
    })
})

// Listar tareas (Pendientes y Completadas + filtro por materia)
router.get('/listarTareas', (req, res) => {
    var idMateria = req.query.idMateria || ''
    var filtro = {}
    if (idMateria) {
        filtro.idMateria = idMateria
    }

    materia.findAll({ order: [['nombreMateria', 'ASC']] })
    .then((materias) => {
        return tarea.findAll({
            where: filtro,
            include: materia,
            order: [['idTarea', 'ASC']]
        })
        .then((tareas) => {
            res.render('pages/listarTareas', {
                tareas,
                materias,
                idMateria
            })
        })
    })
    .catch((e) => {
        console.log('Error en la consulta: ' + e)
    })
})

// Buscar tarea por ID para editar
router.get('/buscarTarea/:idTarea', (req, res) => {
    tarea.findAll({
        where: {
            idTarea: req.params.idTarea
        }
    })
    .then((data) => {
        return materia.findAll({ order: [['nombreMateria', 'ASC']] })
        .then((materias) => {
            res.render('pages/modificarTarea', {
                tarea: data,
                materias
            })
        })
    })
    .catch((e) => {
        console.log('Error en la consulta: ' + e)
    })
})

// Modificar tarea
router.post('/modificarTarea', (req, res) => {
    var idTarea = req.body.idTarea
    const tareaModificada = {
        nombreTarea: req.body.nombreTarea,
        descripcion: req.body.descripcion,
        fechaLimite: req.body.fechaLimite || null,
        idMateria: req.body.idMateria
    }
    tarea.update(tareaModificada, {
        where: {
            idTarea: idTarea
        }
    })
    .then(() => {
        console.log('Tarea modificada exitosamente')
        res.redirect('/listarTareas')
    })
    .catch((e) => {
        console.log('Error al modificar tarea: ' + e)
    })
})

// Cambiar estado (Completar / Reabrir)
router.get('/completarTarea/:idTarea/:estado', (req, res) => {
    const completada = req.params.estado === '1'
    tarea.update({ completada: completada }, {
        where: {
            idTarea: req.params.idTarea
        }
    })
    .then(() => {
        res.redirect('/listarTareas')
    })
    .catch((e) => {
        console.log('Error al actualizar estado: ' + e)
    })
})

// Eliminar tarea
router.get('/eliminarTarea/:idTarea', (req, res) => {
    tarea.destroy({
        where: {
            idTarea: req.params.idTarea
        }
    })
    .then(() => {
        console.log('La tarea se ha eliminado exitosamente')
        res.redirect('/listarTareas')
    })
    .catch((e) => {
        console.log('No fue posible eliminar la tarea: ' + e)
    })
})

module.exports = router
