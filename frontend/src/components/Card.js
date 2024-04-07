import React from 'react'

const Card = ({ className, children }) => {
  return (
    <div className={`border border-[#959595] bg-gray-200 p-[20px] ${className}`}>
      {children}
    </div>
  )
}

export default Card