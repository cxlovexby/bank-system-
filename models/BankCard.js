const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const BankCard = sequelize.define('BankCard', {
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
  cardNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  cardType: {
    type: DataTypes.ENUM('借记卡', '信用卡', '储蓄卡'),
    allowNull: false
  },
  balance: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  limit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  expirationDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  cvv: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('正常', '冻结', '挂失'),
    defaultValue: '正常'
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'bank_cards',
  timestamps: false
});

// 建立关联关系
BankCard.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(BankCard, { foreignKey: 'userId' });

module.exports = BankCard;