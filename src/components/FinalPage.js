import React from 'react';

const FinalPage = ({ onRestart }) => (
  <div className="final-page">
    <h1 className="final-title">
      Happy Birthday, Pranit! 🎂❤️
    </h1>

    <p className="final-message">
      To my amazing boyfriend and favorite person — may this year bring
      you joy, laughter, success, and everything you’ve been wishing for.
      You deserve the very best. 💖✨
    </p>

    <p className="final-message">
      I’m so grateful to have you in my life. Here’s to more adventures,
      silly moments, celebrations, and beautiful memories together. 🥹❤️
    </p>

    <p className="final-message">
      I love you, Pranit. ❤️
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
