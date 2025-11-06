const Workout = require('../models/Workout');

const workoutController = {
  async createWorkout(req, res) {
    try {
      const workout = await Workout.create(req.body);
      res.status(201).json({ message: 'Workout created successfully', workout });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getUserWorkouts(req, res) {
    try {
      const workouts = await Workout.findAll({
        where: { userId: req.params.userId },
        order: [['date', 'DESC']]
      });
      res.json(workouts);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getWorkout(req, res) {
    try {
      const workout = await Workout.findByPk(req.params.id);
      if (!workout) {
        return res.status(404).json({ error: 'Workout not found' });
      }
      res.json(workout);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async updateWorkout(req, res) {
    try {
      const workout = await Workout.findByPk(req.params.id);
      if (!workout) {
        return res.status(404).json({ error: 'Workout not found' });
      }

      await workout.update(req.body);
      res.json({ message: 'Workout updated successfully', workout });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async deleteWorkout(req, res) {
    try {
      const workout = await Workout.findByPk(req.params.id);
      if (!workout) {
        return res.status(404).json({ error: 'Workout not found' });
      }

      await workout.destroy();
      res.json({ message: 'Workout deleted successfully' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getWorkoutSummary(req, res) {
    try {
      const userId = req.params.userId;
      const workouts = await Workout.findAll({
        where: { userId },
        attributes: ['workoutType', 'duration', 'caloriesBurned', 'date']
      });

      const summary = {
        totalWorkouts: workouts.length,
        totalDuration: workouts.reduce((sum, w) => sum + w.duration, 0),
        totalCaloriesBurned: workouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0),
        workoutsByType: workouts.reduce((acc, w) => {
          acc[w.workoutType] = (acc[w.workoutType] || 0) + 1;
          return acc;
        }, {})
      };

      res.json(summary);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};

module.exports = workoutController;