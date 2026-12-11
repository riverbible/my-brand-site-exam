import React from 'react'
import Button from './Button'

const SectionTitle = ({ eyebrow, title, linkText }) => {
  return (
    <div className='section-title'>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {Array.isArray(title)
            ? title.map((line, i) => (
              <span key={i} style={{ display: 'block' }}>
                {line}
              </span>
            ))
            : title}
        </h2>
        {linkText && <Button children={linkText} className={linkText} />}
      </div>
    </div>
  )
}

export default SectionTitle