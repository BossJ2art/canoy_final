const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'fittrack_health_and_fitness', // database name
  'root',        // username
  '',            // password (empty by default in XAMPP)
  {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306,
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test database connection
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connection established successfully.');
  })
  .catch(err => {
    console.error('❌ Unable to connect to the database:', err);
  });

module.exports = sequelize;