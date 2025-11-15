import React, { useEffect, useState } from 'react';
import '@google/model-viewer';
import './ARView.scss';

const ARView = () => {
  const listData = [
    {
      name: "Luxury Condo",
      modelURL: "https://cdn.jsdelivr.net/gh/google/model-viewer@latest/examples/assets/Amethyst.glb", // Example 3D model URL
      description: "A beautiful 2-bedroom condo in the heart of the city.",
      price: "$500,000"
    },
    {
      name: "Modern Villa",
      modelURL: "https://cdn.jsdelivr.net/gh/google/model-viewer@latest/examples/assets/Spaceship.glb", // Example 3D model URL
      description: "A spacious 4-bedroom villa with a large backyard.",
      price: "$1,200,000"
    }
  ];

  const [modelURL, setModelURL] = useState(null);

  useEffect(() => {
    const property = listData[0]; 
    setModelURL(property.modelURL);
  }, []);

  if (!modelURL) {
    return <div className="loading">Loading AR View...</div>;
  }

  return (
    <div className="ar-container">
      <h1 className="ar-header">Explore Our Real Estate Properties in AR</h1>
      
      { }
      <div className="property-cards">
        {listData.map((property, index) => (
          <div className="property-card" key={index}>
            <h2>{property.name}</h2>
            <p>{property.description}</p>
            <p className="price">{property.price}</p>
          </div>
        ))}
      </div>

      { }
      <div id="ar-view" className="ar-view-container">
        <model-viewer
          src={modelURL}
          alt="Real Estate Property"
          auto-rotate
          camera-controls
          ar
          ar-modes="webxr quick-look"
          style={{ width: '100%', height: '500px' }}
        ></model-viewer>
      </div>

      { }
      <button className="ar-button">
        <span role="img" aria-label="ar-icon">📱</span> Try AR
      </button>
    </div>
  );
};

export default ARView;
