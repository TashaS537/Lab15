import React from 'react';
import image from '../assets/image.jpg'; // добавьте любое изображение

function Section() {
  return (
    <div className="section">
      <img 
        src={image} 
        alt="Изображение" 
        className="section-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=Изображение';
        }}
      />
    </div>
  );
}

export default Section;