const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');

router.post('/', parentController.createParent);
router.get('/', parentController.getAllParents);
router.get('/:id', parentController.getParentById);

module.exports = router;
