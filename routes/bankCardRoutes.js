const express = require('express');
const router = express.Router();
const bankCardController = require('../controllers/bankCardController');
const auth = require('../middleware/auth');

// 创建银行卡
router.post('/', auth, bankCardController.createBankCard);

// 获取用户所有银行卡
router.get('/', auth, bankCardController.getUserBankCards);

// 获取单个银行卡信息
router.get('/:id', auth, bankCardController.getBankCardById);

// 更新银行卡信息
router.put('/:id', auth, bankCardController.updateBankCard);

// 删除银行卡
router.delete('/:id', auth, bankCardController.deleteBankCard);

// 存款
router.post('/:id/deposit', auth, bankCardController.deposit);

// 取款
router.post('/:id/withdraw', auth, bankCardController.withdraw);

module.exports = router;