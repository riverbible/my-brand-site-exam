import React from 'react'

const Button = ({ href = '#', className = '', children }) => {
  return (
    <a href={href} className={`btn ${className}`}>{children}</a>
  )
}

export default Button