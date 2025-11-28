// 从localStorage获取令牌
export const getToken = () => {
  return localStorage.getItem('token')
}

// 将令牌存储到localStorage
export const setToken = (token) => {
  localStorage.setItem('token', token)
}

// 从localStorage移除令牌
export const removeToken = () => {
  localStorage.removeItem('token')
}