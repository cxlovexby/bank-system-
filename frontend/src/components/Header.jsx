import { Link, useLocation } from 'react-router-dom'

function Header({ isAuthenticated, onLogout }) {
  const location = useLocation()

  return (
    <header className="header">
      <div className="container">
        <div className="flex-between">
          <div>
            <h1>银行卡管理系统</h1>
            {isAuthenticated && (
              <nav className="nav mt-20">
                <Link 
                  to="/" 
                  className={location.pathname === '/' ? 'active' : ''}
                >
                  我的银行卡
                </Link>
                <Link 
                  to="/add" 
                  className={location.pathname === '/add' ? 'active' : ''}
                >
                  添加银行卡
                </Link>
              </nav>
            )}
          </div>
          {isAuthenticated && (
            <button 
              className="btn btn-secondary" 
              onClick={onLogout}
            >
              退出登录
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header