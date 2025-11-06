const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Nutrition = sequelize.define('Nutrition', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  mealType: {
    type: DataTypes.ENUM('breakfast', 'lunch', 'dinner', 'snack'),
    allowNull: false
  },
  foodItem: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  calories: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  protein: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  carbs: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  fats: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'nutrition',
  timestamps: true
});

User.hasMany(Nutrition, { foreignKey: 'userId' });
Nutrition.belongsTo(User, { foreignKey: 'userId' });

module.exports = Nutrition;