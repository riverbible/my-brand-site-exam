import React, { useEffect, useState } from 'react'
import './Sustainability.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'

const slides = [
  { img: '/images/sustain-1.png' },
  { img: '/images/hero-1.png' },
  { img: '/images/sustain-2.png' },
  { img: '/images/sustain-3.png' },
  { img: '/images/sustain-4.png' },
  { img: '/images/sustain-5.png' },
]

const track = [...slides, ...slides]

const SLIDE_W = 675
const DELAY = 4000

const Sustainability = () => {
  const { current, getOffset, goNext, goPrev, setCurrent } = useLoopSlider(track.length, {
    start: 1,
    center: true,
  })

  // 처음부터 자동 재생하려면 true, 수동 시작이면 false
  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })

  const goTo = (index) => {
    const other = index + slides.length
    const near =
      Math.abs(getOffset(index, current)) <= Math.abs(getOffset(other, current))
        ? index
        : other

    setCurrent(near)
  }

  // 재생 중일 때만 DELAY 간격으로 다음 카드 이동
  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      goNext()
    }, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, goNext])

  return (
    <section className='section sustain' id="sustain">
      <div className="inner">
        <SectionTitle
          eyebrow="Sustainability"
          title={t('sustain.title', { returnObjects: true })}
        />
        <div className="slider">
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w)), ${isCenter ? '0px' : 'var(--slide-y)'})`,
                    transition: Math.abs(offset) > 2 ? 'none' : undefined,
                  }}

                >
                  <img src={slide.img} alt={title} />
                  <a href="#" className='label'>
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className='nav-wrap'>
            <button
              type='button'
              className='nav prev'
              onClick={goPrev}
              aria-label={t('common.prev')}
            >←</button>
            <button
              type='button'
              onClick={goNext}
              className='nav next'
              aria-label={t('common.next')}
            >→</button>
            <div
              className="pagenation"
              style={{
                '--sustain-delay': `${DELAY}ms`,
                '--ring-duration': `${Math.round(DELAY * 0.9)}ms`, // 예: 4000ms -> 3200ms
              }}
            >
              {slides.map((_, index) => {
                const isActive = index === current % slides.length
                return (
                  <button
                    key={isActive ? `${index}-${current}` : index}
                    className={[
                      'dot',
                      isActive ? 'active' : '',
                      isActive && !isPlaying ? 'paused' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={t('sustain.goTo', { num: index + 1 })}
                  />
                )
              })}
              <button
                type="button"
                className="pause"
                aria-label={isPlaying ? t('common.pause') : t('common.play')}
                onClick={() => setIsPlaying((prev) => !prev)}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sustainability
