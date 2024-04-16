import React from 'react'

const CustomButton = ({ children, className }) => {
  return (
    <button 
        className={`flex items-center justify-center font-medium text-[12px] font-[Poppins] py-3 px-6 w-[150px] h-[45px] rounded-full hover:bg-white hover:text-black duration-500 ${className}`}
    >
      {children}
    </button>
  )
}

export default CustomButton