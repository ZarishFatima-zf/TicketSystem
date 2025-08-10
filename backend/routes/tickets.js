const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/ticketsController');

router.get('/', ctrl.getAll);
router.post('/', ctrl.create);
router.put('/:id/done', ctrl.markDone);
router.put('/:id', ctrl.update);

module.exports = router;
