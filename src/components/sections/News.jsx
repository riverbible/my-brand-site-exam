import React, { useEffect, useRef, useState } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'

const news = [
  { type: 'press', img: '/images/news-1.png' },
  { type: 'video', img: '/images/news-2.png' },
  { type: 'report', img: '/images/news-3.png' },
  { type: 'notice', img: '/images/news-4.png' },
  { type: 'magazine', img: '/images/news-5.png' },
]

const COUNT = news.length
const track = [...news, ...news, ...news, ...news, ...news, ...news]

const News = () => {
  const { t } = useTranslation()
  const { current, setCurrent } = useLoopSlider(track.length)

  const [animate, setAnimate] = useState(false)
  const isResettingRef = useRef(false)
  const resetTimerRef = useRef(null)
  const startX = useRef(0)

  // 첫 진입 시 가운데 세트(COUNT)로 즉시 배치
  useEffect(() => {
    setCurrent(COUNT)
    const raf = requestAnimationFrame(() => setAnimate(true))
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resetTimerRef.current)
    }
  }, [setCurrent])

  const normalizeToCenter = (idx) => {
    const mod = ((idx % COUNT) + COUNT) % COUNT
    return COUNT + mod
  }

  const jumpWithoutAnimate = (targetIndex) => {
    clearTimeout(resetTimerRef.current)
    isResettingRef.current = true
    setAnimate(false)
    setCurrent(targetIndex)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimate(true)
        resetTimerRef.current = setTimeout(() => {
          isResettingRef.current = false
        }, 50)
      })
    })
  }

  const stepBy = (delta) => {
    if (isResettingRef.current) return

    const next = current + delta

    // 양끝 복제 구간을 넘어가려 하면 먼저 가운데 세트의 동일 위치로 무음 보정 후 한 칸 이동
    if (next < 1 || next >= track.length - 1) {
      const base = normalizeToCenter(current)
      isResettingRef.current = true
      setAnimate(false)
      setCurrent(base)

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true)
          setCurrent(base + delta)
          isResettingRef.current = false
        })
      })
      return
    }

    setAnimate(true)
    setCurrent(next)
  }

  const handleNext = () => stepBy(1)
  const handlePrev = () => stepBy(-1)

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return

    // 가운데 세트 [COUNT, COUNT * 2 - 1] 밖으로 나갔을 때만 보정
    if (current < COUNT || current >= COUNT * 2) {
      jumpWithoutAnimate(normalizeToCenter(current))
    }
  }

  const progress = ((((current - COUNT) % COUNT) + COUNT) % COUNT + 1) / COUNT * 100

  const onPointerDown = (e) => {
    startX.current = e.clientX
  }

  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current
    if (diff < -30) handleNext()
    if (diff > 30) handlePrev()
    startX.current = 0
  }

  const onPointerCancel = () => {
    startX.current = 0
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
        <div
          className="viewport"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <ul
            className="cards"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(calc(-${current} * (var(--card-w) + var(--gap))))`,
              transition: animate ? 'transform 0.35s ease' : 'none',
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
            <button type="button" onClick={handlePrev} aria-label={t('common.prev')}>←</button>
            <button type="button" onClick={handleNext} aria-label={t('common.next')}>→</button>
          </div>
        </div>
        <div className="progress">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  )
}

export default News