const db = require('../config/db');

const PersonalModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM personal ORDER BY id DESC');
        return rows;
    },
    crear: async (datos) => {
        const { cedula, nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion } = datos;
        const sql = `INSERT INTO personal (cedula, nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        await db.query(sql, [cedula, nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion]);
    },
    eliminar: async (id) => {
        await db.query('DELETE FROM personal WHERE id = ?', [id]);
    }
};

module.exports = PersonalModel;