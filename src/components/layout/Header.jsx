import React, { useEffect, useRef, useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import './Header.css'
const menuIds = ['about', 'business', 'sustain', 'projects', 'recruit', 'news']

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef(null)

  const { t, i18n } = useTranslation()
  const menus = t('header.menus', {
    returnObjects: true
  })

  const changeLang = (lang) => {
    if (lang == i18n.language) return
    const html = document.documentElement

    html.classList.add('lang-fade')
    setTimeout(() => {
      i18n.changeLanguage(lang)
      localStorage.setItem('lang', lang)
      html.lang = lang
      html.classList.remove('lang-fade')
    }, 250)
  }

  useEffect(() => {
    const headerH = headerRef.current.offsetHeight

    // console.log(headerH);
    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerH : 0

      setIsScrolled(window.scrollY > heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)

  }, [])

  const langButtons = (
    <div className="lang">
      <button type='button'
        className={i18n.language == 'ko' ? 'active' : ''}
        onClick={() => changeLang('ko')}
      >KOR</button>
      <button type='button'
        className={i18n.language == 'en' ? 'active' : ''}
        onClick={() => changeLang('en')}
      >ENG</button>
    </div>
  )

  return (
    <header
      className={isScrolled ? 'header scrolled' : 'header'}
      ref={headerRef}>
      <div className="inner">
        <h1>
          <Logo />
        </h1>
        <nav>
          <ul className="gnb">
            {menus.map((menu, index) => (
              <li key={index}>
                <a href={`#${menuIds[index]}`}>{menu}</a>
              </li>
            ))}
          </ul>
        </nav>
        {langButtons}
      </div>
    </header>
  )
}

export default Header