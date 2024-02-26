import React from 'react'

const Avatar = ({src, className}) => {
  return (
    // Add onClick to direct user to the user profile when name or profile is clicked
    <img 
        src={src} 
        alt="Avatar" 
        className={`h-5 w-5 rounded-full ${className}`} 
    />
  )
}

export default Avatar