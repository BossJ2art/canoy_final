const Nutrition = require('../models/Nutrition');

const nutritionController = {
  async createNutritionEntry(req, res) {
    try {
      const nutrition = await Nutrition.create(req.body);
      res.status(201).json({ message: 'Nutrition entry created successfully', nutrition });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getUserNutrition(req, res) {
    try {
      const nutrition = await Nutrition.findAll({
        where: { userId: req.params.userId },
        order: [['date', 'DESC'], ['mealType', 'ASC']]
      });
      res.json(nutrition);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getNutritionEntry(req, res) {
    try {
      const nutrition = await Nutrition.findByPk(req.params.id);
      if (!nutrition) {
        return res.status(404).json({ error: 'Nutrition entry not found' });
      }
      res.json(nutrition);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async updateNutritionEntry(req, res) {
    try {
      const nutrition = await Nutrition.findByPk(req.params.id);
      if (!nutrition) {
        return res.status(404).json({ error: 'Nutrition entry not found' });
      }

      await nutrition.update(req.body);
      res.json({ message: 'Nutrition entry updated successfully', nutrition });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async deleteNutritionEntry(req, res) {
    try {
      const nutrition = await Nutrition.findByPk(req.params.id);
      if (!nutrition) {
        return res.status(404).json({ error: 'Nutrition entry not found' });
      }

      await nutrition.destroy();
      res.json({ message: 'Nutrition entry deleted successfully' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getNutritionSummary(req, res) {
    try {
      const userId = req.params.userId;
      const date = req.query.date || new Date().toISOString().split('T')[0];
      
      const nutrition = await Nutrition.findAll({
        where: { 
          userId,
          date 
        }
      });

      const summary = {
        date,
        totalEntries: nutrition.length,
        totalCalories: nutrition.reduce((sum, n) => sum + n.calories, 0),
        totalProtein: nutrition.reduce((sum, n) => sum + (n.protein || 0), 0),
        totalCarbs: nutrition.reduce((sum, n) => sum + (n.carbs || 0), 0),
        totalFats: nutrition.reduce((sum, n) => sum + (n.fats || 0), 0),
        mealsByType: nutrition.reduce((acc, n) => {
          if (!acc[n.mealType]) {
            acc[n.mealType] = [];
          }
          acc[n.mealType].push(n);
          return acc;
        }, {})
      };

      res.json(summary);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};

module.exports = nutritionController;