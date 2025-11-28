const { Sequelize } = require('sequelize');
require('dotenv').config();

// 创建Sequelize实例
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: console.log,
    timezone: '+08:00',
    dialectOptions: {
      // 允许自动创建数据库
      multipleStatements: true
    }
  }
);

// 测试数据库连接并创建数据库（如果不存在）
const testConnection = async () => {
  try {
    // 先连接到MySQL服务器（不指定数据库）
    const tempSequelize = new Sequelize({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      dialect: 'mysql',
      logging: false
    });
    
    // 创建数据库（如果不存在）
    await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await tempSequelize.close();
    
    // 连接到指定数据库
    await sequelize.authenticate();
    console.log('MySQL连接成功');
  } catch (error) {
    console.error('MySQL连接失败:', error);
  }
};

testConnection();

module.exports = sequelize;