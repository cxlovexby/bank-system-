import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBankCard } from '../services/bankCardService'

function AddBankCard() {
  const [formData, setFormData] = useState({
    cardType: '借记卡',
    limit: 0
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      // 对于借记卡，设置额度为0
      const cardData = {
        ...formData,
        limit: formData.cardType === '借记卡' ? 0 : formData.limit
      }
      
      await createBankCard(cardData)
      setSuccess('银行卡创建成功')
      // 3秒后跳转到首页
      setTimeout(() => {
        navigate('/')
      }, 3000)
    } catch (err) {
      setError(err.response?.data?.message || '创建银行卡失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card mt-20">
        <h2>添加银行卡</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cardType">银行卡类型</label>
            <select
              id="cardType"
              name="cardType"
              value={formData.cardType}
              onChange={handleChange}
              required
            >
              <option value="借记卡">借记卡</option>
              <option value="信用卡">信用卡</option>
              <option value="储蓄卡">储蓄卡</option>
            </select>
          </div>
          
          {formData.cardType === '信用卡' && (
            <div className="form-group">
              <label htmlFor="limit">信用额度</label>
              <input
                type="number"
                id="limit"
                name="limit"
                value={formData.limit}
                onChange={handleChange}
                min="0"
                step="1000"
                required
              />
            </div>
          )}
          
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <div className="flex">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? '创建中...' : '创建银行卡'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBankCard