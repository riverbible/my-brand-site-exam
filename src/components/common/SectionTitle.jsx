import React from 'react'
import Button from './Button'

const SectionTitle = ({ eyebrow, title, linkText, linkClass }) => {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <div className='section-title'>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {lines.map((line, i) => (
            <span key={i} style={{ display: 'block' }}>
              {line}
            </span>
          ))}
        </h2>
        {linkText && <Button children={linkText} className={linkClass} />}
      </div>
    </div>
  )
}

export default SectionTitle