import React from 'react'
import Logo from '../common/Logo'

const Header = () => {
  const menuIds = ['about', 'business', 'sustain', 'projects', 'contact', 'news']
  return (
    <header className="header">
      <div className='inner'>
        <h1>
          <Logo />
        </h1>
        <nav>
          <ul className="gnb">
            {menuIds.map((menu,index)=>(
              <li key={index}>
                <a href="#"></a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lang">
          <button type='button'>KOR</button>
          <button type='button'>ENG</button>
        </div>
      </div>
    </header>
  )
}

export default Header
