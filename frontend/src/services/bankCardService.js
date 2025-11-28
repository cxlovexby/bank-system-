import api from './api'

// 创建银行卡
export const createBankCard = (cardData) => {
  return api.post('/bankcards', cardData)
}

// 获取用户所有银行卡
export const getUserBankCards = () => {
  return api.get('/bankcards')
}

// 获取单个银行卡信息
export const getBankCardById = (id) => {
  return api.get(`/bankcards/${id}`)
}

// 更新银行卡信息
export const updateBankCard = (id, cardData) => {
  return api.put(`/bankcards/${id}`, cardData)
}

// 删除银行卡
export const deleteBankCard = (id) => {
  return api.delete(`/bankcards/${id}`)
}

// 存款
export const deposit = (id, amount) => {
  return api.post(`/bankcards/${id}/deposit`, { amount })
}

// 取款
export const withdraw = (id, amount) => {
  return api.post(`/bankcards/${id}/withdraw`, { amount })
}