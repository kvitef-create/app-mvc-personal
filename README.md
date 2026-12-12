# Aplicación Web MVC - Gestión de Personal

Aplicación desarrollada con **Node.js**, **Express**, **EJS** y **MariaDB** siguiendo el patrón de arquitectura **Modelo-Vista-Controlador (MVC)**.

## Estructura del Proyecto
- `config/db.js`: Conexión a la base de datos MariaDB (`bd_personal`).
- `models/personalModel.js`: Consultas SQL para listar y registrar personal.
- `controllers/personalController.js`: Lógica de negocio entre las vistas y el modelo.
- `routes/personalRoutes.js`: Definición de rutas HTTP.
- `views/index.ejs`: Interfaz web con formulario y tabla de registros.

## Ejecución Local
1. Instalar dependencias: `npm install`
2. Iniciar servidor: `node app.js`
3. Abrir en el navegador: `http://localhost:3000`
