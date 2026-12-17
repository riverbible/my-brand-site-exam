import React, { useTransition } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'

const news = [
  { type: 'press', img: '/images/news-1.png' },
  { type: 'video', img: '/images/news-2.png' },
  { type: 'magazine', img: '/images/news-3.png' },
  { type: 'press', img: '/images/news-1.png' },
  { type: 'video', img: '/images/news-2.png' },
  { type: 'magazine', img: '/images/news-3.png' },
  { type: 'press', img: '/images/news-1.png' },
  { type: 'video', img: '/images/news-2.png' },
]

const track = [...news, ...news]
const News = () => {
  const { t } = useTranslation()

  const { goNext, goPrev, getOffset } = useLoopSlider(track.length)

  return (
    <section className='section news' id='news'>
      <div className="inner">
        <SectionTitle
          eyebrow="PR CENTER"
          title={t('news.title')}
          linkText={t('news.link')}
          linkClass="sm"
        />
        <div className="viewport">
          <ul className="cards">
            {track.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px)))`,
                    transition: offset < -2 || offset > 7 ? 'none' : undefined,
                  }}

                  key={index}>
                  <img src={item.img} alt={item.type} />
                  <div className="overlay">
                    <h3>{t(`news.types.${item.type}`)}</h3>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="arrows">
            <button type="button" onClick={goPrev} aria-label={t('common.prev')}>←</button>
            <button type="button" onClick={goNext} aria-label={t('common.next')}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default News