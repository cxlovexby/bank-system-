const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

// 创建Express应用
const app = express();

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 引入数据库连接
const sequelize = require('./config/db');

// 引入模型
const User = require('./models/User');
const BankCard = require('./models/BankCard');

// 同步数据库模型
const syncModels = async () => {
  try {
    await sequelize.sync({
      alter: true, // 自动修改表结构，开发环境使用
      // force: true, // 强制删除并重新创建表，谨慎使用
    });
    console.log('数据库模型同步成功');
  } catch (error) {
    console.error('数据库模型同步失败:', error);
  }
};

syncModels();

// 引入路由
const userRoutes = require('./routes/userRoutes');
const bankCardRoutes = require('./routes/bankCardRoutes');

// 注册路由
app.use('/api/users', userRoutes);
app.use('/api/bankcards', bankCardRoutes);

// 测试路由
app.get('/', (req, res) => {
  res.send('银行卡管理系统后端API');
});

// 监听端口
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});