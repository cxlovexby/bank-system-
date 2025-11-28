const jwt = require('jsonwebtoken');

// 验证JWT令牌的中间件
const auth = (req, res, next) => {
  try {
    // 从请求头获取令牌
    const token = req.header('Authorization').replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: '未提供认证令牌' });
    }

    // 验证令牌
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 将用户ID添加到请求对象
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: '无效的认证令牌' });
  }
};

module.exports = auth;