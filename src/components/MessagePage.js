import React from 'react';
import ImageWithFallback from './ImageWithFallback';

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
        src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80"
        alt="Colorful birthday celebration"
      />
    </div>

    <h1 className="title">🎂 Happy Birthday, Pranit! 🎂</h1>
    <h3 className="date">Today is all about celebrating you ❤️</h3>

    <p className="message">
      My dearest Pranit ❤️,

      <br /><br />

      Happy birthday to the person who makes my days brighter just by
      being in them. Today is all about you, and I hope it brings you
      as much happiness as you bring to the people lucky enough to know you.

      <br /><br />

      I love the way you can make an ordinary moment feel special. Your
      warmth, your smile, your sense of humor, and all the little things
      that make you you mean more to me than I can put into words.

      <br /><br />

      Thank you for being my favorite person to talk to, laugh with,
      make memories with, and look forward to seeing. I feel so lucky
      to have you in my life and to call you my boyfriend.

      <br /><br />

      I hope this next year brings you exciting opportunities, peaceful
      days, big wins, plenty of laughter, and everything your heart is
      hoping for. You deserve to feel celebrated today and every day.

      <br /><br />

      Whatever this year has in store, I’ll be cheering you on and
      reminding you how amazing you are. I can’t wait for all the
      conversations, adventures, and little moments still ahead of us.

      <br /><br />

      Happy birthday, Pranit. I love you so much, and I’m grateful for
      every moment we get to share. 🎂🎉❤️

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
