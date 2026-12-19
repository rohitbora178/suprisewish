import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import birthdayPhotos from '../constants/birthdayPhotos';

const AboutPage = ({ onNext, onBack }) => (
  <div className="about-page">
    <div>
      <ImageWithFallback
        className="about-image"
        src={birthdayPhotos[2].src}
        alt={birthdayPhotos[2].alt}
      />
    </div>

    <h1 className="subTitle-con">A Little More About You, Ajay ❤️</h1>

    <p>
      Ajay, you made my birthday feel warm, joyful, and completely
      unforgettable. I’m still smiling when I think about celebrating
      together — especially that cake and all the laughter around it. ❤️
    </p>

    <p>
      It means so much that you made the effort to celebrate me. You have
      a way of making the people around you feel cared for, and I’m so
      grateful I got to feel that love on my special day.
    </p>

    <p>
      I love your smile, your kind heart, and the happiness you bring to
      even the simplest moments. Being with you is one of my favorite
      things.
    </p>

    <p>
      Now it’s my turn to wish you a year filled with good health, big
      dreams, new adventures, and so many reasons to smile. You deserve
      to feel celebrated every day. 🌟
    </p>

    <p>
      Thank you for the thoughtful birthday, the sweet memories, and
      being someone I can count on. I’ll always treasure the little
      things we share just as much as the big moments.
    </p>

    <p>
      I’m grateful for our story — for the laughter, the support, and
      every new memory. I can’t wait to see what our next chapter brings.
      💕
    </p>

    <p>
      Happy birthday, Ajay. I love you, and I hope your day feels as
      wonderful and special as the birthday you gave me. 🎂🥂
    </p>

    <div className="button-container">
      <button onClick={onBack} className="back-arrow-btn">
        ←
      </button>
      <button onClick={onNext} className="next-btn">
        Share Your Thoughts →
      </button>
    </div>
  </div>
);

export default AboutPage;
