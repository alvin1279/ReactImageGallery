import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/images')
      .then(response => {
        setImages(response.data);
      })
      .catch(error => {
        console.error('Error fetching images:', error);
      });
  }, []);

  // Function to extract the file name from the image path
  const extractFileName = (path) => {
    return path.split('/').pop();
  };

  return (
    <div className="App">
      <h1>Image Viewer</h1>
      <div className="image-grid">
        {images.map((image, index) => (
          <div key={index} className="image-tile">
            <img src={`http://localhost:5000${image}`} alt={`img-${index}`} />
            <p className="image-name">{extractFileName(image)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
