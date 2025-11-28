const BankCard = require('../models/BankCard');

// 生成随机银行卡号
const generateCardNumber = () => {
  let cardNumber = '6222';
  for (let i = 0; i < 12; i++) {
    cardNumber += Math.floor(Math.random() * 10);
  }
  return cardNumber;
};

// 生成随机CVV
const generateCVV = () => {
  return Math.floor(100 + Math.random() * 900).toString();
};

// 创建银行卡
exports.createBankCard = async (req, res) => {
  try {
    const { cardType, limit } = req.body;
    const userId = req.user.id;

    // 生成银行卡号和CVV
    const cardNumber = generateCardNumber();
    const cvv = generateCVV();

    // 设置有效期为5年后
    const expirationDate = new Date();
    expirationDate.setFullYear(expirationDate.getFullYear() + 5);

    // 创建新银行卡
    const newBankCard = await BankCard.create({
      userId,
      cardNumber,
      cardType,
      balance: 0,
      limit: limit || 0,
      expirationDate,
      cvv
    });

    res.status(201).json({ message: '银行卡创建成功', card: newBankCard });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 获取用户所有银行卡
exports.getUserBankCards = async (req, res) => {
  try {
    const userId = req.user.id;
    const bankCards = await BankCard.findAll({
      where: { userId }
    });
    res.status(200).json(bankCards);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 获取单个银行卡信息
exports.getBankCardById = async (req, res) => {
  try {
    const { id } = req.params;
    const bankCard = await BankCard.findByPk(id);

    if (!bankCard) {
      return res.status(404).json({ message: '银行卡不存在' });
    }

    // 检查是否为银行卡所有者
    if (bankCard.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此银行卡' });
    }

    res.status(200).json(bankCard);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 更新银行卡信息
exports.updateBankCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const bankCard = await BankCard.findByPk(id);

    if (!bankCard) {
      return res.status(404).json({ message: '银行卡不存在' });
    }

    // 检查是否为银行卡所有者
    if (bankCard.userId !== req.user.id) {
      return res.status(403).json({ message: '无权修改此银行卡' });
    }

    // 更新银行卡状态
    await bankCard.update({ status });

    res.status(200).json({ message: '银行卡信息更新成功', card: bankCard });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 删除银行卡
exports.deleteBankCard = async (req, res) => {
  try {
    const { id } = req.params;

    const bankCard = await BankCard.findByPk(id);

    if (!bankCard) {
      return res.status(404).json({ message: '银行卡不存在' });
    }

    // 检查是否为银行卡所有者
    if (bankCard.userId !== req.user.id) {
      return res.status(403).json({ message: '无权删除此银行卡' });
    }

    await bankCard.destroy();
    res.status(200).json({ message: '银行卡删除成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 存款
exports.deposit = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    const bankCard = await BankCard.findByPk(id);

    if (!bankCard) {
      return res.status(404).json({ message: '银行卡不存在' });
    }

    // 检查是否为银行卡所有者
    if (bankCard.userId !== req.user.id) {
      return res.status(403).json({ message: '无权操作此银行卡' });
    }

    // 检查存款金额是否合法
    if (amount <= 0) {
      return res.status(400).json({ message: '存款金额必须大于0' });
    }

    // 更新余额
    const newBalance = parseFloat(bankCard.balance) + parseFloat(amount);
    await bankCard.update({ balance: newBalance });

    res.status(200).json({ message: '存款成功', balance: newBalance });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

// 取款
exports.withdraw = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    const bankCard = await BankCard.findByPk(id);

    if (!bankCard) {
      return res.status(404).json({ message: '银行卡不存在' });
    }

    // 检查是否为银行卡所有者
    if (bankCard.userId !== req.user.id) {
      return res.status(403).json({ message: '无权操作此银行卡' });
    }

    // 检查取款金额是否合法
    if (amount <= 0) {
      return res.status(400).json({ message: '取款金额必须大于0' });
    }

    // 检查余额是否足够
    if (parseFloat(bankCard.balance) < parseFloat(amount)) {
      return res.status(400).json({ message: '余额不足' });
    }

    // 更新余额
    const newBalance = parseFloat(bankCard.balance) - parseFloat(amount);
    await bankCard.update({ balance: newBalance });

    res.status(200).json({ message: '取款成功', balance: newBalance });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};