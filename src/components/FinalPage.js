import React from 'react';

const FinalPage = ({ onRestart }) => (
  <div className="final-page">
    <h1 className="final-title">
      Happy Birthday, Ajay! 🎂❤️
    </h1>

    <p className="final-message">
      To the person who made my birthday unforgettable — may your year
      bring you joy, laughter, success, and everything you’ve been
      wishing for. You deserve the very best. 💖✨
    </p>

    <p className="final-message">
      I’m so grateful to have you in my life, Ajay. Thank you for making
      me feel so loved on my birthday. Here’s to more adventures,
      celebrations, and beautiful memories together. 🥹❤️
    </p>

    <p className="final-message">
      I love you, Ajay. ❤️
      <br />
      Happy birthday, sweetheart. Here’s to us and all the good times ahead. ♾️
    </p>

    <div className="final-hearts">
      <span>❤️</span>
      <span>🎂</span>
      <span>💖</span>
      <span>🎁</span>
      <span>🥳</span>
      <span>✨</span>
    </div>

    <div className="balloons-container">
      <div className="balloon">🎈</div>
      <div className="balloon">🎈</div>
      <div className="balloon">🎈</div>
      <div className="balloon">🎈</div>
      <div className="balloon">🎈</div>
    </div>

    <div className="confetti-container">
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
      <div className="confetti-piece"></div>
    </div>

    <button onClick={onRestart} className="restart-btn">
      Relive Our Story ❤️
    </button>
  </div>
);

export default FinalPage;
