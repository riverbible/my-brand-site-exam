import React, { useState } from 'react'
import './Business.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../../components/common/SectionTitle'

const businesses = [
  { en: 'Materials', img: '/images/biz-1.png' },
  { en: 'Components', img: '/images/biz-2.png' },
  { en: 'General Trading', img: '/images/biz-3.png' },
  { en: 'Sports Fashion', img: '/images/biz-4.png' },
  { en: 'Chemical', img: '/images/biz-5.png' },
]

const Business = () => {
  const { t } = useTranslation()
  const texts = t('business.items', { returnObjects: true });
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className='section gray business' id='business'>
      <div className='inner'>
        <SectionTitle eyebrow={"BUSINESS"}
          title={t('business.title')}
          linkText={t('business.link')}
          linkClass={'sm'} />
        <ul className="cards">
          {businesses.map((item, index) => (
            <li key={item.en}
              className={index == activeIndex ? 'active' : ''}
              onMouseEnter={() => setActiveIndex(index)} >
              <img src={item.img} alt={item.en} />
              <span className="num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="icon" />
              <div className="text">
                <p>{item.en}</p>
                <h3>{texts[index].name}</h3>
                <p className="desc">
                  {texts[index].desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business
