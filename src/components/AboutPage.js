import React from 'react';
import ImageWithFallback from './ImageWithFallback';

const AboutPage = ({ onNext, onBack }) => (
  <div className="about-page">
    <div>
      <ImageWithFallback
        className="about-image"
        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
        alt="A festive celebration with lights"
      />
    </div>

    <h1 className="subTitle-con">A Little More About You, Pranit ❤️</h1>

    <p>
      Today, I want to celebrate the person you are and all the ways
      you make life a little brighter. You’re my favorite person, my
      best friend, and the boyfriend I feel so lucky to have. ❤️
    </p>

    <p>
      I admire your kindness, your sense of humor, and the way you bring
      your own energy to every moment. There’s something special about
      being around you that makes even an ordinary day feel better.
    </p>

    <p>
      Thank you for listening, making me laugh, sharing your time with
      me, and being someone I can count on. I treasure the little things
      we share just as much as the big moments.
    </p>

    <p>
      I hope this new year of your life brings you confidence, success,
      good health, and plenty of reasons to smile. Keep chasing the
      things that matter to you — I’ll always be cheering you on. 🌟
    </p>

    <p>
      I hope you feel appreciated not only today, but every day. You
      deserve all the happiness, laughter, and love coming your way.
    </p>

    <p>
      I’m grateful for the story we’re writing together: for the
      conversations, the laughter, the support, and every new memory.
      I can’t wait to see what the next chapter brings. 💕
    </p>

    <p>
      Pranit, you make my world better simply by being in it. Thank you
      for being you — my person, my favorite hello, and the one I love.
      ❤️
    </p>

    <p>
      Happy birthday, sweetheart. I love you, and I hope your day is as
      wonderful as you are. 🎂🥂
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
