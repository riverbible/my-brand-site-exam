import React, { useRef, useState } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'

const news = [
  { type: 'press', img: '/images/news-1.png' },
  { type: 'video', img: '/images/news-2.png' },
  { type: 'report', img: '/images/news-3.png' },
  { type: 'notice', img: '/images/news-4.png' },
  { type: 'magazine', img: '/images/news-5.png' },
]

// 오른쪽 끝까지 끊김 없이 이어지도록 복제
const track = [...news, ...news, ...news]

const News = () => {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  const [animate, setAnimate] = useState(true)
  const isResettingRef = useRef(false)

  const progress = ((current % news.length) + 1) / news.length * 100
  const startX = useRef(0);

  const onPointerDown = (e) => {
    startX.current = e.clientX
  }
  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current

    if (diff < -50) goNext();
    if (diff > 50) goPrev();
  }

  const goNext = () => {
    if (isResettingRef.current) return
    setAnimate(true)
    setCurrent((prev) => (prev < news.length ? prev + 1 : prev))
  }

  const goPrev = () => {
    if (isResettingRef.current) return
    if (current === 0) {
      // 맨 앞(0)에서 이전으로 갈 때는 끝 지점(news.length)으로 순간 이동한 뒤 한 칸 뒤로 슬라이드
      isResettingRef.current = true
      setAnimate(false)
      setCurrent(news.length)

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          isResettingRef.current = false
          setAnimate(true)
          setCurrent(news.length - 1)
        })
      })
      return
    }

    setAnimate(true)
    setCurrent((prev) => prev - 1)
  }

  const handleTransitionEnd = (e) => {
    if (e.propertyName !== 'transform') return

    if (current === news.length) {
      isResettingRef.current = true
      setAnimate(false)
      setCurrent(0)

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          isResettingRef.current = false
          setAnimate(true)
        })
      })
    }
  }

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
          <ul
            className="cards"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(calc(-${current} * ((100% - 18px * 4) / 5 + 18px)))`,
              transition: animate ? 'transform 0.45s ease' : 'none',
            }}
          >
            {track.map((item, index) => (
              <li key={index}>
                <img src={item.img} alt={t(`news.types.${item.type}`)} />
                <div className="overlay">
                  <h3>{t(`news.types.${item.type}`)}</h3>
                </div>
              </li>
            ))}
          </ul>
          <div className="arrows">
            <button type="button" onClick={goPrev} aria-label={t('common.prev')}>←</button>
            <button type="button" onClick={goNext} aria-label={t('common.next')}>→</button>
          </div>
          <div className="progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default News