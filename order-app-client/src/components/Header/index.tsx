import { NavLink, Link } from 'react-router-dom'
import { useNavigate } from 'react-router'

import './styles.css'

const Header = () => {
  const navigate = useNavigate()

  return (
    <header>
      <div className="header-content_logo" onClick={() => navigate('/')}>
        <img src={'https://www.setel.com/assets/logo.svg'} alt="logo" />
      </div>
    </header>
  )
}

export default Header
