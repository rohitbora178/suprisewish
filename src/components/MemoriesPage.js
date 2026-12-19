import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import birthdayPhotos from '../constants/birthdayPhotos';

const MemoriesPage = ({ onNext, onBack }) => {
  return (
    <div className="memories-page">
      <h1 className="memories-title">
        💖 My Birthday, Made Beautiful by You
      </h1>

      <div className="memories-content">
        <p>
          Ajay, my birthday felt extra special because you were right there
          beside me. The cake, the smiles, and the way you made sure I felt
          celebrated are memories I’ll keep close to my heart.
        </p>

        <p>
          Here are a few snapshots of us — and a little reminder of how
          grateful I am for you. ❤️
        </p>

        <div className="memory-gallery">
          <h2>📸 Our Little Celebration Album</h2>
          <p>
            From birthday cake to our everyday smiles, these are some of my
            favorite moments with you.
          </p>
          <div className="gallery-grid">
            {birthdayPhotos.slice(0, 10).map((photo) => (
              <figure className="memory-photo" key={photo.src}>
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="gallery-img"
                  loading="lazy"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="future-message">
          <h2>❤️ Here’s to More Moments Together</h2>
          <p>
            Thank you, Ajay, for making my birthday feel so loved and
            unforgettable.
          </p>
          <p>
            I can’t wait for all the celebrations, adventures, and little
            everyday memories still waiting for us. ❤️
          </p>
        </div>
      </div>

      <div className="button-container">
        <button onClick={onBack} className="back-arrow-btn">
          ←
        </button>
        <button onClick={onNext} className="about-btn">
          A Little More About You 💖 →
        </button>
      </div>
    </div>
  );
};

export default MemoriesPage;
