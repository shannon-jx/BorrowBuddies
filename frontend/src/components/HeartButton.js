import React from 'react'
import { FiHeart } from "react-icons/fi";

const HeartButton = () => {
  return (
    <button 
      className="flex items-center justify-center bg-black bg-opacity-30 p-1 rounded-full w-5 h-5"
      // Add onClick to add listing to wishlist
    >
        <FiHeart color="white" />
    </button>
  )
}

export default HeartButton