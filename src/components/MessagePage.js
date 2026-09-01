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
        src="https://assets.teenvogue.com/photos/61fc278aed95ef661a323504/16:9/w_1920,c_limit/GettyImages-1201616507.jpg"
        alt="Shraddha"
      />
    </div>

    <h1 className="title">🎂 Happy Birthday My Love, Shraddha 🎂</h1>
    <h3 className="date">30 / 03 / 2027</h3>

    <p className="message">
      My Dear Wife, My Love, Shraddha ❤️,

      <br /><br />

      Today is not just your birthday. It is the day the person who
      became such an important part of my life came into this world.
      And honestly, I feel lucky that life brought you into mine.

      <br /><br />

      Happy Birthday to my beautiful wife, my partner, and the person
      with whom I get to share this journey of life. ❤️

      <br /><br />

      There are so many things I could say about you, but sometimes
      words simply aren't enough. Your smile, your care, your presence,
      your little habits, and even the small moments we share mean more
      to me than I can properly explain.

      <br /><br />

      You are not just someone I love. You are a part of my life, my
      happiness, my memories, and my future. Having you beside me makes
      even ordinary days feel special.

      <br /><br />

      I also want to say something from the deepest part of my heart.
      I know I have made mistakes, and there may have been moments when
      my words or actions hurt you. For all those moments, I am truly
      sorry.

      <br /><br />

      I may not always be perfect, and sometimes I may not express my
      feelings in the right way, but one thing I want you to always
      know is that my love for you is real. I never want my mistakes to
      become bigger than the love and respect I have for you.

      <br /><br />

      I promise to keep learning, keep understanding you, and keep
      becoming a better husband for you. I don't want to just celebrate
      your birthday today — I want to create countless beautiful
      birthdays and memories with you in the years ahead.

      <br /><br />

      My biggest wish for you is that you always stay happy, healthy,
      confident, and smiling. May you achieve everything you dream of.
      May every year bring you more happiness, success, peace, and love.

      <br /><br />

      And whenever life gets difficult, I hope you remember that you
      don't have to face it alone. I am here, and I want to continue
      walking beside you through every beautiful moment and every
      difficult one.

      <br /><br />

      Thank you for being my wife. Thank you for all the love, care,
      memories, and moments we have shared together.

      <br /><br />

      I don't know what the future holds, but I know one thing —
      I want you to be a part of it. ❤️

      <br /><br />

      Once again, Happy Birthday, my beautiful Shraddha. 🎂🎉❤️

      <br /><br />

      I love you more than these words can ever explain.

      <br /><br />

      Always yours,  
      Your Husband ❤️

      <br /><br />

      Keep smiling, keep shining, and keep being the beautiful person
      you are. 😊❤️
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
        Tell your husband how this message made you feel ❤️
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
