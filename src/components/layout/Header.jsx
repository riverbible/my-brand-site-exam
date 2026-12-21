import React, { useEffect, useRef, useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import './Header.css'
const menuIds = ['about', 'business', 'sustain', 'projects', 'recruit', 'news']

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const headerRef = useRef(null)

  const { t, i18n } = useTranslation()
  const menus = t('header.menus', {
    returnObjects: true
  })

  useEffect(() => {
    if (!isOpen) return

    const html = document.documentElement
    html.classList.add('menu-open')

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1024) setIsOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      html.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [isOpen])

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
      >KOR</button> <span>|</span>
      <button type='button'
        className={i18n.language == 'en' ? 'active' : ''}
        onClick={() => changeLang('en')}
      >ENG</button>
    </div>
  )

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <>
      <header
        className={isScrolled ? 'header scrolled' : 'header'}
        ref={headerRef}>
        <div className="inner">
          <h1>
            <Logo />
          </h1>
          <nav>
            <ul className="gnb">
              {menus.map((menu, index) => {
                const id = menuIds[index]
                return (
                  <li key={id} className={activeId === id ? 'active' : ''}>
                    <a href={`#${id}`} onClick={() => setActiveId(id)}>
                      {menu}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
          {langButtons}
          <button
            type='button'
            className={isOpen ? 'menu-btn open' : 'menu-btn'}
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setIsOpen(!isOpen)}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <div className={isOpen ? "m-menu open" : "m-menu"}>
        <ul className="m-gnb">
          {menus.map((menu, index) => (
            <li key={menuIds[index]} style={{ '--i': index }} >
              <a href={`#${menuIds[index]}`} onClick={closeMenu}>
                {menu}
                <span className='arrow'>→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="m-bottom">
          {langButtons}
          <small>
            2026 KMTC
          </small>
        </div>
      </div>
    </>
  )
}

export default Header