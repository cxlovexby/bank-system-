import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import BankCardList from './pages/BankCardList'
import AddBankCard from './pages/AddBankCard'
import Header from './components/Header'
import { getToken, removeToken } from './utils/auth'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // 检查用户是否已登录
    const token = getToken()
    setIsAuthenticated(!!token)
  }, [])

  const handleLogout = () => {
    removeToken()
    setIsAuthenticated(false)
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* 公共路由 */}
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/register" element={<Register />} />
          
          {/* 需要认证的路由 */}
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                <>
                  <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
                  <BankCardList />
                </>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/add" 
            element={
              isAuthenticated ? (
                <>
                  <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
                  <AddBankCard />
                </>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          
          {/* 默认重定向到登录页 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App