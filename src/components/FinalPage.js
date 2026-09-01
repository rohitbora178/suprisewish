import React from 'react';

const FinalPage = ({ onRestart }) => (
  <div className="final-page">
    <h1 className="final-title">
      Happy Birthday, My Love Shraddha! 🎂❤️
    </h1>

    <p className="final-message">
      To my beautiful wife, my partner, and my favorite person —
      may this birthday be the beginning of another beautiful year
      filled with love, laughter, happiness, and countless memories
      together. 💖✨
    </p>

    <p className="final-message">
      No matter where life takes us, I will always be grateful that
      I get to walk through it with you. Here's to many more birthdays,
      adventures, silly moments, beautiful memories, and years of
      choosing each other. 🥹❤️
    </p>

    <p className="final-message">
      I love you, Shraddha. ❤️
      <br />
      Happy Birthday, my wife, my partner, my forever. ♾️💍
    </p>

    <div className="final-hearts">
      <span>❤️</span>
      <span>🎂</span>
      <span>💖</span>
      <span>🎁</span>
      <span>💍</span>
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
