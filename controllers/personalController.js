const PersonalModel = require('../models/personalModel');

const personalController = {
    listar: async (req, res) => {
        try {
            const listaPersonal = await PersonalModel.obtenerTodos();
            res.render('index', { personal: listaPersonal });
        } catch (error) {
            res.status(500).send('Error al obtener datos: ' + error.message);
        }
    },
    guardar: async (req, res) => {
        try {
            await PersonalModel.crear(req.body);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error al guardar registro: ' + error.message);
        }
    },
    eliminar: async (req, res) => {
        try {
            await PersonalModel.eliminar(req.params.id);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error al eliminar: ' + error.message);
        }
    }
};

module.exports = personalController;