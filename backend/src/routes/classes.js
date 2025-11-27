const express = require('express');
const router = express.Router();
const classController = require('../controllers/classController');

router.post('/', classController.createClass);
router.get('/', classController.getClasses);
router.get('/:id', classController.getClassById);
router.post('/:class_id/register', classController.registerStudent);
router.get('/:class_id/students', classController.getClassStudents);

module.exports = router;
