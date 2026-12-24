import React, { useEffect, useRef, useState } from 'react'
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

const DELAY = 4000
const DRAG_THRESHOLD = 50

const Sustainability = () => {
  const { current, getOffset, goNext, goPrev, setCurrent } = useLoopSlider(track.length, {
    start: 1,
    center: true,
  })

  const [isPlaying, setIsPlaying] = useState(true)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const pointerIdRef = useRef(null)
  const startXRef = useRef(0)
  const dragXRef = useRef(0)
  const movedRef = useRef(false)
  const wasPlayingRef = useRef(true)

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

  useEffect(() => {
    if (!isPlaying || isDragging) return

    const timer = setInterval(() => {
      goNext()
    }, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, isDragging, goNext])

  const finishDrag = (e, shouldCommit) => {
    if (pointerIdRef.current !== e.pointerId) return

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    const delta = dragXRef.current
    pointerIdRef.current = null
    dragXRef.current = 0

    setIsDragging(false)
    setDragX(0)

    if (shouldCommit) {
      if (delta < -DRAG_THRESHOLD) {
        goNext()
      } else if (delta > DRAG_THRESHOLD) {
        goPrev()
      }
    }

    if (wasPlayingRef.current) {
      setIsPlaying(true)
    }

    // 드래그 직후 <a> 클릭이 발동하지 않도록 잠깐 차단
    if (movedRef.current) {
      requestAnimationFrame(() => {
        movedRef.current = false
      })
    }
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (e.target.closest('button, a, .nav-wrap, .pagenation')) return

    pointerIdRef.current = e.pointerId
    startXRef.current = e.clientX
    dragXRef.current = 0
    movedRef.current = false
    wasPlayingRef.current = isPlaying

    e.currentTarget.setPointerCapture?.(e.pointerId)
    setIsDragging(true)
    setIsPlaying(false)
  }

  const onPointerMove = (e) => {
    if (pointerIdRef.current !== e.pointerId) return

    const delta = e.clientX - startXRef.current
    if (Math.abs(delta) > 12) {
      movedRef.current = true
    }

    dragXRef.current = delta
    setDragX(delta)
  }

  const onPointerUp = (e) => finishDrag(e, true)
  const onPointerCancel = (e) => finishDrag(e, false)

  const onClickCapture = (e) => {
    if (e.target.closest('button, .nav-wrap, .pagenation')) return
    if (movedRef.current) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  return (
    <section className='section sustain' id="sustain">
      <div className="inner">
        <SectionTitle
          eyebrow="Sustainability"
          title={t('sustain.title', { returnObjects: true })}
        />
        <div
          className={`slider ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onClickCapture={onClickCapture}
        >
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li
                  key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w) + ${dragX}px), ${isCenter ? '0px' : 'var(--slide-y)'})`,
                    transition: isDragging || Math.abs(offset) > 2 ? 'none' : undefined,
                  }}
                >
                  <img src={slide.img} alt={title} draggable={false} />
                  <a href="#" className='label' draggable={false}>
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
                '--ring-duration': `${Math.round(DELAY * 0.9)}ms`,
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