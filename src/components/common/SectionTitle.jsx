import React from 'react'

const SectionTitle = ({ eyebrow, title, linkText }) => {
  return (
    <div className='section-title'>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {linkText && <a href='#' className='btn'>{linkText}</a>}
      </div>
    </div>
  )
}

export default SectionTitle