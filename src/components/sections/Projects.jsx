import React from 'react'
import './Project.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'

const projectImage = [
  { img: '/images/project-1.png' },
  { img: '/images/project-2.png' },
]

const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section className='section gray projects' id='projects'>
      <div className="inner">
        <SectionTitle
          eyebrow={"PROJECTS"}
          title={t('projects.title', { returnObjects: true })}
          linkText={t('projects.link', { returnObjects: true })}
          linkClass={'sm'}
        />
        {projects.map((item, index) => (
          <div key={index} className={index % 2 == 1 ? 'row reverse' : 'row'}>
            <div className="photo">
              <img src={projectImage[index].img} alt={item.name} />
              <p>{item.name} <small>{item.meta}</small></p>
            </div>
            <div className="desc">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Button>{t('projects.button')}</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
