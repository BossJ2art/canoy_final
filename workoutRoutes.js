const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');

router.post('/', workoutController.createWorkout);
router.get('/user/:userId', workoutController.getUserWorkouts);
router.get('/:id', workoutController.getWorkout);
router.put('/:id', workoutController.updateWorkout);
router.delete('/:id', workoutController.deleteWorkout);
router.get('/user/:userId/summary', workoutController.getWorkoutSummary);

module.exports = router;