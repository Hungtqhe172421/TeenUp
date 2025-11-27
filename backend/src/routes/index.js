const express = require('express');
const router = express.Router();

const parentsRouter = require('./parents');
const studentsRouter = require('./students');
const classesRouter = require('./classes');
const subscriptionsRouter = require('./subscriptions');

router.use('/parents', parentsRouter);
router.use('/students', studentsRouter);
router.use('/classes', classesRouter);
router.use('/subscriptions', subscriptionsRouter);

module.exports = router;

