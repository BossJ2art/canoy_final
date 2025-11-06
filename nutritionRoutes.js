const express = require('express');
const router = express.Router();
const nutritionController = require('../controllers/nutritionController');

router.post('/', nutritionController.createNutritionEntry);
router.get('/user/:userId', nutritionController.getUserNutrition);
router.get('/:id', nutritionController.getNutritionEntry);
router.put('/:id', nutritionController.updateNutritionEntry);
router.delete('/:id', nutritionController.deleteNutritionEntry);
router.get('/user/:userId/summary', nutritionController.getNutritionSummary);

module.exports = router;