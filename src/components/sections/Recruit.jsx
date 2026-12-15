import React from 'react'
import './Recruit.css'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'

const Recruit = () => {
  const { t } = useTranslation()
  return (
    <section className='section recruit' id='recruit'>
      <div className="inner">
        <h2>{t('recruit.title')}</h2>
        <p>{t('recruit.desc')}</p>
        <div className="buttons">
          <Button className='white'>{t('recruit.careers')}</Button>
          <Button className='line'>{t('recruit.contact')}</Button>
        </div>
      </div>
    </section>
  )
}

export default Recruit
