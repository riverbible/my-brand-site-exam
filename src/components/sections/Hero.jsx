import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Hero.css'
import useLoopSlider from '../../hooks/useLoopSlider'

const images = ['/images/hero-1.png', '/images/hero-2.png', '/images/hero-3.png']
const DELAY = 5000

const Hero = () => {
  const { t } = useTranslation()
  const rawSlides = t('hero.slides', { returnObjects: true })
  const slides = Array.isArray(rawSlides) ? rawSlides : []
  const totalCount = slides.length || images.length

  const { current, goNext, goPrev } = useLoopSlider(totalCount, { start: 0 })
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying || !totalCount) return

    const timer = setInterval(goNext, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, current, goNext, totalCount])

  if (!slides.length) return null

  const slide = slides[current % slides.length]

  return (
    <section className='hero'>
      {images.map((img, index) => (
        <div
          key={img}
          className={index === current % images.length ? 'bg active' : 'bg'}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      <div className="inner">
        <div className="text" key={current}>
          <p className="eyebrow">{slide.eyebrow}</p>
          <h1>
            {slide.title[0]}
            <br />
            {slide.title[1]}
          </h1>
          <p>{slide.desc}</p>
        </div>
        <div className="controls">
          <p className="count">
            <strong>{String((current % slides.length) + 1).padStart(2, '0')}</strong> /
            <span>{String(slides.length).padStart(2, '0')}</span>
          </p>
          <div className="bar">
            <span
              key={current}
              className={isPlaying ? 'fill' : 'fill paused'}
              style={{ animationDuration: `${DELAY}ms` }}
            />
          </div>
          <div className="buttons">
            <button
              type='button'
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? t('common.pause') : t('common.play')}
            >
              {isPlaying ? '❚❚' : '▶'}
            </button>
            <button type='button' onClick={goPrev} aria-label={t('common.prev')}> ‹ </button>
            <button type='button' onClick={goNext} aria-label={t('common.next')}> › </button>
          </div>
          <div className="scroll">SCROLL ↓</div>
        </div>
      </div>
    </section>
  )
}

export default Hero