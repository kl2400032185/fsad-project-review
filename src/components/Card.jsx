import React from 'react';

const Card = ({ image, title, subtitle, price, rating, buttonText, onButtonClick }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-info">{subtitle}</p>
        <div className="flex justify-between items-center">
          {price && <span className="card-price">₹{price}/night</span>}
          {rating && <span className="card-rating">★ {rating}</span>}
        </div>
        {buttonText && (
          <button 
            className="btn btn-primary" 
            style={{width: '100%', marginTop: '10px'}}
            onClick={onButtonClick}
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;