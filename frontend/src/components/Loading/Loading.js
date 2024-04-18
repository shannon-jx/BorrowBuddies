import React from 'react';
import logo from '../../assets/images/BBLogo.png';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-dark-blue">
        <img src={logo} alt="Logo" className="w-[300px] object-contain" />
      <div className="mt-2 white animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-white mr-3">
      </div>
      <div className="text-xl font-bold text-white mt-2">Loading...</div>
    </div>
  );
};

export default LoadingSpinner;