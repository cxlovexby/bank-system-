import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../services/userService'
import { setToken } from '../utils/auth'

function Login({ setIsAuthenticated }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await login(formData)
      // 保存令牌到localStorage
      setToken(response.token)
      setIsAuthenticated(true)
      // 跳转到首页
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || '登录失败，请检查用户名和密码')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <h2>用户登录</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">用户名</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">密码</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button 
          type="submit" 
          className="btn btn-primary btn-block mt-20"
          disabled={loading}
        >
          {loading ? '登录中...' : '登录'}
        </button>
        <div className="text-center mt-20">
          <p>还没有账号？ <Link to="/register">立即注册</Link></p>
        </div>
      </form>
    </div>
  )
}

export default Login