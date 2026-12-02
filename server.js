var express = require('express')
var tareaRoutes = require('./routes/tarea-routes')

var app = express()

// Motor de vistas
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))

app.use('/', tareaRoutes)

var port = process.env.PORT || 3000
app.listen(port, () => {
    console.log('Servidor iniciado en el puerto: ' + port)
})
