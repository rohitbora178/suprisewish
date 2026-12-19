import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import birthdayPhotos from '../constants/birthdayPhotos';

const MessagePage = ({
  onNext,
  onReactionChange,
  reactionEmoji,
  reactionMeanings
}) => (
  <div className="card">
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

    <div className="cardHeader">
      <ImageWithFallback
        className="cardImage"
        src={birthdayPhotos[10].src}
        alt={birthdayPhotos[10].alt}
      />
    </div>

    <h1 className="title">🎂 Happy Birthday, Ajay! 🎂</h1>
    <h3 className="date">Today, I’m celebrating the person who made my birthday so special ❤️</h3>

    <p className="message">
      My dearest Ajay ❤️,

      <br /><br />

      I keep thinking about my birthday — the cake, the smiles, and how
      you made the whole day feel so full of love. Thank you for showing
      up for me and turning a celebration into a memory I’ll always keep.

      <br /><br />

      It wasn’t just the cake or the photos; it was the care behind every
      little moment. Having you beside me made me feel seen, cherished,
      and very, very lucky.

      <br /><br />

      Thank you for being my favorite person to laugh with, make memories
      with, and turn an ordinary day into something wonderful. I’m so
      grateful to have you in my life.

      <br /><br />

      Today it’s my turn to celebrate you. I hope the year ahead brings
      you happiness, exciting adventures, good health, big wins, and all
      the love you so freely give to others.

      <br /><br />

      I’ll always be cheering you on, appreciating your kind heart, and
      looking forward to every conversation, celebration, and little
      moment still ahead of us.

      <br /><br />

      Happy birthday, Ajay. Thank you for making my birthday beautiful —
      now let me make yours just as special. I love you! 🎂🎉❤️

      <br /><br />

      Always yours,  
      Your girl ❤️
    </p>

    <button onClick={onNext} className="next-btn">
      See Our Memories → ❤️
    </button>

    <br />
    <br />

    <div className="hearts">
      <span>❤️</span>
      <span>💖</span>
      <span>💕</span>
      <span>💗</span>
    </div>

    <div className="emoji-reaction-section">
      <h3>Your First Reaction 💭</h3>

      <p className="emoji-subtitle">
        Pick the emoji that best describes how this message made you feel ❤️
      </p>

      <div className="emoji-reactions">
        {['😍', '🥰', '💕', '😊', '🎉', '✨', '💖', '😂'].map((emoji) => (
          <button
            key={emoji}
            className={`emoji-btn ${
              reactionEmoji === emoji ? 'selected' : ''
            }`}
            onClick={() => onReactionChange(emoji)}
            title={emoji}
          >
            {emoji}
          </button>
        ))}
      </div>

      {reactionEmoji && (
        <p className="emoji-selected">
          <strong>
            {reactionEmoji} {reactionMeanings[reactionEmoji]}
          </strong>
        </p>
      )}
    </div>
  </div>
);

export default MessagePage;
