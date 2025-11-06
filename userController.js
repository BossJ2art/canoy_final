const User = require('../models/User');
const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');

const userController = {
  async register(req, res) {
    try {
      const { username, email, password, fullName, age, weight, height, fitnessGoal } = req.body;
      
      const user = await User.create({
        username,
        email,
        password,
        fullName,
        age,
        weight,
        height,
        fitnessGoal
      });

      res.status(201).json({
        message: 'User registered successfully',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName
        }
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      
      const user = await User.findOne({ where: { email } });
      
      if (!user || user.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      res.json({
        message: 'Login successful',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName
        }
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getUserProfile(req, res) {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ['password'] }
      });
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async updateUserProfile(req, res) {
    try {
      const { age, weight, height, fitnessGoal } = req.body;
      
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      await user.update({ age, weight, height, fitnessGoal });
      
      res.json({ message: 'Profile updated successfully', user });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getUserStats(req, res) {
    try {
      const userId = req.params.id;
      
      const recentWorkouts = await Workout.findAll({
        where: { userId },
        order: [['date', 'DESC']],
        limit: 5
      });

      const today = new Date().toISOString().split('T')[0];
      const todayNutrition = await Nutrition.findAll({
        where: { 
          userId,
          date: today
        }
      });

      const totalCalories = todayNutrition.reduce((sum, entry) => sum + entry.calories, 0);
      const totalWorkouts = await Workout.count({ where: { userId } });

      res.json({
        recentWorkouts,
        todayNutrition: {
          entries: todayNutrition,
          totalCalories
        },
        totalWorkouts
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};

module.exports = userController;