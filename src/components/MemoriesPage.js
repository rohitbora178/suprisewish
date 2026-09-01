import React, { useState } from 'react';
import ImageWithFallback from './ImageWithFallback';

const shraddhaMemories = [
  {
    title: '❤️ The Beginning of Us',
    image:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    alt: 'A couple sharing a beautiful moment',
    paragraphs: [
      `Every beautiful relationship has a beginning, and ours has a
      special place in my heart. I still remember the early days when
      Shraddha and I started getting to know each other.`,
      
      `At first, we were simply two people getting to know one another.
      But slowly, the conversations became longer, the smiles became
      more meaningful, and somewhere along the way, she became someone
      I couldn't imagine my life without. ❤️`
    ]
  },

  {
    title: '💬 The Conversations That Brought Us Closer',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Couple talking and connecting',
    paragraphs: [
      `Some of my favorite memories aren't necessarily big events.
      Sometimes they are simply the conversations we had — the random
      talks, the jokes, the teasing, the serious discussions, and the
      moments when we could talk about absolutely anything.`,
      
      `Those conversations helped me understand Shraddha not just as
      my wife, but as the person she truly is — her dreams, her fears,
      her happiness, and all the little things that make her special. ❤️`
    ]
  },

  {
    title: '🥰 The Little Things I Remember',
    image:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Romantic couple moment',
    paragraphs: [
      `There are certain little moments that may seem ordinary to
      everyone else but mean everything to me.`,
      
      `The way Shraddha smiles, the way she reacts to something funny,
      the little arguments, the teasing, the unexpected calls, and the
      simple moments we spend together — these are the memories I want
      to keep forever. 💕`
    ]
  },

  {
    title: '💍 The Moment We Became One',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    alt: 'Wedding couple',
    paragraphs: [
      `Then came the most beautiful chapter of our story — becoming
      husband and wife. 💍❤️`,
      
      `Marriage wasn't just a new relationship status. For me, it meant
      choosing Shraddha as my partner for life — someone with whom I
      want to share happiness, challenges, dreams, responsibilities,
      laughter, and every chapter that comes next.`,
      
      `That moment changed our story forever, and I will always be
      grateful that I get to call her my wife. ❤️`
    ]
  },

  {
    title: '🌍 The Adventures Still Waiting for Us',
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Couple traveling together',
    paragraphs: [
      `Our memories are not only about the past. Some of my favorite
      memories are the ones we haven't created yet. ✨`,
      
      `There are places we still want to visit, foods we still want to
      try, photographs we still need to take, and countless adventures
      waiting for us.`,
      
      `I want to travel with Shraddha, explore new places with her,
      laugh until our stomachs hurt, get lost somewhere together, and
      come back with stories that we will tell each other years later. 🌍❤️`
    ]
  },

  {
    title: '🏡 Our Life Together',
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    alt: 'Warm home representing life together',
    paragraphs: [
      `The most beautiful part of our story is that it doesn't end with
      one special day. It continues every single day we spend together.`,
      
      `The ordinary moments — eating together, talking at night,
      laughing over something silly, helping each other, making plans,
      and simply being together — are the moments that make a marriage
      meaningful. ❤️`,
      
      `I don't need every day to be perfect. I just want us to keep
      choosing each other, understanding each other, and growing
      together.`
    ]
  },

  {
    title: '♾️ The Memories We Will Create',
    image:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    alt: 'Couple holding hands',
    paragraphs: [
      `When I look at everything we have experienced together, I realize
      that our story is still only beginning.`,
      
      `There are birthdays still to celebrate, anniversaries still to
      come, trips still to take, dreams still to achieve, and thousands
      of ordinary days that I want to spend with you.`,
      
      `Shraddha, I don't just want to remember our past. I want to build
      a future full of memories with you. ❤️`,
      
      `You are not just a memory in my life.
      You are the person I want beside me while we create all the
      memories that are still waiting for us. ♾️❤️`
    ]
  }
];

const MemoriesPage = ({ onNext, onBack }) => {
  const [galleryExpanded, setGalleryExpanded] = useState(false);

  return (
    <div className="memories-page">

      <h1 className="memories-title">
        🌳 Our Memories Tree ❤️
      </h1>

      <div className="memories-content">

        <p>
          Every relationship is made up of hundreds of little moments.
          Some are unforgettable because they are big, while others stay
          in our hearts simply because they happened with the person we
          love.
        </p>

        <p>
          These are some of the memories that make our journey special.
          And the beautiful thing is — our story is still being written. ❤️
        </p>

        {shraddhaMemories.map((memory, index) => (
          <div className="branch" key={index}>

            <h2>{memory.title}</h2>

            <ImageWithFallback
              src={memory.image}
              alt={memory.alt}
              className="branch-img"
            />

            {memory.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                {paragraph}
              </p>
            ))}

          </div>
        ))}

        <div className="memory-gallery">

          <h2>📸 Our Special Moments</h2>

          <p>
            And these are just a few moments. There are so many more
            memories that belong only to us. ❤️
          </p>

          <div className="gallery-grid">

            {shraddhaMemories
              .slice(0, galleryExpanded ? shraddhaMemories.length : 4)
              .map((image, index) => (
                <ImageWithFallback
                  key={index}
                  src={image.image}
                  alt={image.alt}
                  className="gallery-img"
                  loading="lazy"
                />
              ))}

          </div>

          {shraddhaMemories.length > 4 && (
            <button
              className="load-more-btn"
              onClick={() =>
                setGalleryExpanded((prev) => !prev)
              }
            >
              {galleryExpanded
                ? 'Show less'
                : `Load more (${shraddhaMemories.length - 4})`}
            </button>
          )}

        </div>

        <div className="future-message">

          <h2>❤️ And Our Story Continues...</h2>

          <p>
            Shraddha, some of my favorite memories are the ones we haven't
            even made yet.
          </p>

          <p>
            Whatever comes next — happiness, challenges, adventures,
            success, or unexpected moments — I want to experience it
            with you.
          </p>

          <p>
            Because the best part of my memories isn't the place,
            the date, or the photograph.
          </p>

          <p>
            <strong>
              It's the fact that you were there. ❤️
            </strong>
          </p>

        </div>

      </div>

      <div className="button-container">

        <button
          onClick={onBack}
          className="back-arrow-btn"
        >
          ←
        </button>

        <button
          onClick={onNext}
          className="about-btn"
        >
          More About Shraddha 💖 →
        </button>

      </div>

    </div>
  );
};

export default MemoriesPage;
