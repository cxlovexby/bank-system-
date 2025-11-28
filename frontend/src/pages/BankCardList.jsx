import { useState, useEffect } from 'react'
import { getUserBankCards, updateBankCard, deposit, withdraw } from '../services/bankCardService'

function BankCardList() {
  const [bankCards, setBankCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [actionCardId, setActionCardId] = useState(null)
  const [actionType, setActionType] = useState('')
  const [amount, setAmount] = useState('')

  // 获取银行卡列表
  const fetchBankCards = async () => {
    setLoading(true)
    try {
      const response = await getUserBankCards()
      setBankCards(response)
    } catch (err) {
      setError('获取银行卡列表失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBankCards()
  }, [])

  // 格式化日期
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) {
        return '无效日期'
      }
      return `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, '0')}`
    } catch (error) {
      return '无效日期'
    }
  }

  // 格式化金额
  const formatAmount = (amount) => {
    try {
      const numAmount = parseFloat(amount)
      if (isNaN(numAmount)) {
        return '0.00'
      }
      return numAmount.toFixed(2)
    } catch (error) {
      return '0.00'
    }
  }

  // 处理银行卡状态更新
  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateBankCard(id, { status: newStatus })
      setSuccess('银行卡状态更新成功')
      fetchBankCards() // 刷新列表
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('更新银行卡状态失败')
      setTimeout(() => setError(''), 3000)
    }
  }

  // 处理存款/取款
  const handleActionSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!amount || parseFloat(amount) <= 0) {
      setError('请输入有效的金额')
      return
    }

    try {
      if (actionType === 'deposit') {
        await deposit(actionCardId, parseFloat(amount))
        setSuccess('存款成功')
      } else if (actionType === 'withdraw') {
        await withdraw(actionCardId, parseFloat(amount))
        setSuccess('取款成功')
      }
      fetchBankCards() // 刷新列表
      setActionCardId(null)
      setActionType('')
      setAmount('')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.message || '操作失败')
      setTimeout(() => setError(''), 3000)
    }
  }

  return (
    <div className="container">
      <div className="card mt-20">
        <h2>我的银行卡</h2>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        {loading ? (
          <div className="text-center mt-20">加载中...</div>
        ) : bankCards.length === 0 ? (
          <div className="text-center mt-20">
            <p>您还没有银行卡，点击<a href="/add">这里</a>添加</p>
          </div>
        ) : (
          <div className="bank-card-list">
            {bankCards.map((card) => (
              <div key={card.id} className="bank-card-item">
                <div className="card-type">{card.cardType}</div>
                <div className="card-number">{card.cardNumber}</div>
                <div className="card-info">
                  <div>
                    <div>持卡人</div>
                    <div>余额: ¥{formatAmount(card.balance)}</div>
                  </div>
                  <div>
                    <div>有效期: {formatDate(card.expirationDate)}</div>
                    <div>CVV: {card.cvv}</div>
                  </div>
                </div>
                <div className="card-status">{card.status}</div>
                
                <div className="flex mt-20">
                  {card.status === '正常' && (
                    <>
                      <button 
                        className="btn btn-primary" 
                        onClick={() => {
                          setActionCardId(card.id)
                          setActionType('deposit')
                        }}
                      >
                        存款
                      </button>
                      <button 
                        className="btn btn-primary" 
                        onClick={() => {
                          setActionCardId(card.id)
                          setActionType('withdraw')
                        }}
                      >
                        取款
                      </button>
                      <button 
                        className="btn btn-secondary" 
                        onClick={() => handleStatusChange(card.id, '冻结')}
                      >
                        冻结
                      </button>
                    </>
                  )}
                  {card.status === '冻结' && (
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleStatusChange(card.id, '正常')}
                    >
                      解冻
                    </button>
                  )}
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleStatusChange(card.id, '挂失')}
                  >
                    挂失
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 存款/取款弹窗 */}
      {actionCardId && (
        <div className="card mt-20">
          <h3>{actionType === 'deposit' ? '存款' : '取款'}</h3>
          <form onSubmit={handleActionSubmit}>
            <div className="form-group">
              <label htmlFor="amount">金额</label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="0"
                required
              />
            </div>
            <div className="flex mt-20">
              <button type="submit" className="btn btn-primary">
                确认
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setActionCardId(null)
                  setActionType('')
                  setAmount('')
                }}
              >
                取消
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default BankCardList