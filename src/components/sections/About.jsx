import React, { useEffect, useState } from 'react'
import './About.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../../components/common/SectionTitle'
import useInView from '../../hooks/useInView'
const GAP = 400

const CountUp = ({ end, start, delay }) => {
  const [count, setCount] = useState(0)


  useEffect(() => {
    if (!start) return

    const steps = 50
    const duration = 1500
    let step = 0
    let timer;

    const wait = setTimeout(() => {
      timer = setInterval(() => {
        step++
        setCount(Math.round((end / steps) * step))
        if (step == steps) clearInterval(timer)
      }, duration / steps)
    }, delay)

    return () => {
      clearTimeout(wait)
      clearInterval(timer)
    }

  }, [start, end, delay])

  return <strong>{count.toLocaleString()}</strong>
}

const About = () => {
  const { t } = useTranslation()

  const desc = t('about.desc', { returnObjects: true })
  const stats = t('about.stats', { returnObjects: true })
  const title = t('about.title', { returnObjects: true })
  const [statsRef, inView] = useInView(0.5)
  return (
    <section className='section about' id='about'>
      <div className="inner">
        <div className="top">
          <div>
            <SectionTitle
              eyebrow="ABOUT US"
              title={title}
              linkText={t('about.button')}
            />
          </div>
          <div className="desc">
            {desc.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <ul className={inView ? 'stats in-view' : 'stats'} ref={statsRef} >
          {stats.map((item, index) => (
            <li key={item.label} className='reveal' style={{ '--delay': `${index * GAP}ms` }}>
              <CountUp end={item.num} start={inView} delay={index * GAP} />
              <span className='unit'>{item.unit}</span>
              <div className='label'>{item.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About