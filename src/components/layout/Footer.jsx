import React, { useState, useEffect, useRef } from 'react'
import './Footer.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menuIds = ['about', 'business', 'sustain', 'projects', 'recruit', 'news']

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()
  const menus = t('footer.menus', { returnObjects: true })
  const familySites = t('footer.familySites', { returnObjects: true })
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const header = document.querySelector('header')
    const headerH = header ? header.offsetHeight : 0

    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerH : 0
      const isAtTop = window.scrollY <= 10

      setShowTop(!isAtTop && window.scrollY > heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className='footer'>
      <div className="inner">
        <div className="top">
          <Logo />
          <div className={isOpen ? 'family open' : 'family'}>
            <button type='button' onClick={() => setIsOpen(!isOpen)}>
              FAMILY SITE <span className="arrow" aria-hidden="true" />
            </button>
            {isOpen && (
              <ul>
                {familySites.map((site) => (
                  <li key={site}>
                    <a href="#">{site}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <ul className="fnb">
          {menus.map((menu, index) => (
            <li key={menu}>
              <a href={`#${menuIds[index]}`}>{menu}</a>
            </li>
          ))}
        </ul>
        <div className="bottom">
          <address>
            {t('footer.address')}
            <br />
            {t('footer.tel')} · {t('footer.email')}
          </address>
          <div className="policy">
            <a href="#" className='strong'>{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>
        </div>
        <p className="copy">
          {t('footer.copy')}
        </p>
      </div>
      <a
        href="#top"
        onClick={scrollTop}
        className={showTop ? 'top-btn show' : 'top-btn'}
      >
        TOP
      </a>
    </footer>
  )
}

export default Footer