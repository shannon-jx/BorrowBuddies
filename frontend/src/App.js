import React from 'react';
import './App.css';
import Listings from './pages/Listings';
import ImageUpload from './components/ImageUpload';

function App() {
  return (
    <div className="App">
      <Listings />
      <ImageUpload />
    </div>
  );
}

export default App;
