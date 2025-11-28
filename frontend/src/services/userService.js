import api from './api'

// 用户注册
export const register = (userData) => {
  return api.post('/users/register', userData)
}

// 用户登录
export const login = (credentials) => {
  return api.post('/users/login', credentials)
}

// 获取用户信息
export const getUserInfo = () => {
  return api.get('/users/me')
}