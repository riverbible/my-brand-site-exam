import React from 'react'

const Button = ({ herf = '#', className = '', children }) => {
  return (
    <a herf={herf} className={`btn ${className}`}>{children}</a>
  )
}

export default Button