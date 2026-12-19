import React, { useState } from 'react';
import ImageWithFallback from './ImageWithFallback';

const pranitMemories = [
  {
    title: '❤️ The Story of Us',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    alt: 'A couple enjoying time together',
    paragraphs: [
      `Every relationship is made up of little moments that become
      special because we share them. I’m grateful for the story we’re
      creating together, one day at a time. ❤️`,
      `Pranit, having you by my side makes even the simplest moments
      feel like memories I want to keep.`
    ]
  },
  {
    title: '💬 Our Favorite Conversations',
    image:
      'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80',
    alt: 'Friends sharing a conversation outdoors',
    paragraphs: [
      `Some of the best moments are the ones spent talking about
      everything and nothing — sharing a laugh, listening to each other,
      and just enjoying being together.`,
      `I love that I can share my thoughts with you and make room for
      all the little conversations still to come. ❤️`
    ]
  },
  {
    title: '🥰 The Little Things',
    image:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    alt: 'A romantic moment shared by a couple',
    paragraphs: [
      `It’s often the everyday things that mean the most: your smile,
      a kind word, a silly joke, or simply knowing you’re there.`,
      `Those small moments are a big part of why I feel so lucky to have
      you in my life, Pranit. 💕`
    ]
  },
  {
    title: '🎉 Reasons to Celebrate',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Colorful birthday balloons and decorations',
    paragraphs: [
      `Today is one more reason to celebrate you — the person you are,
      the happiness you bring, and all the good things you make possible.`,
      `I hope your birthday is full of your favorite people, plenty of
      laughter, and moments that make you feel truly special. 🎂`
    ]
  },
  {
    title: '🌍 Adventures Ahead',
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
    alt: 'A scenic landscape ready for an adventure',
    paragraphs: [
      `There are new places to explore, new things to try, and so many
      experiences still ahead of us.`,
      `I’m excited for the adventures we’ll share and the stories we’ll
      make along the way. ✨`
    ]
  },
  {
    title: '♾️ More Moments to Come',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    alt: 'A joyful celebration with lights',
    paragraphs: [
      `A birthday is a lovely reminder to look back with gratitude and
      ahead with excitement. I’m thankful for the memories we already
      share and all the ones waiting for us.`,
      `Pranit, I’m so happy you’re part of my life. Here’s to many more
      laughs, celebrations, and beautiful little moments together. ❤️`
    ]
  }
];

const MemoriesPage = ({ onNext, onBack }) => {
  const [galleryExpanded, setGalleryExpanded] = useState(false);

  return (
    <div className="memories-page">
      <h1 className="memories-title">
        💖 Little Moments, Big Memories
      </h1>

      <div className="memories-content">
        <p>
          Every relationship is made up of moments big and small. The
          best ones are often the simple moments shared with someone
          who makes life brighter.
        </p>

        <p>
          Pranit, I’m grateful for the memories we share and excited for
          the ones we’re still creating. ❤️
        </p>

        {pranitMemories.map((memory, index) => (
          <div className="branch" key={index}>
            <h2>{memory.title}</h2>
            <ImageWithFallback
              src={memory.image}
              alt={memory.alt}
              className="branch-img"
            />
            {memory.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>
        ))}

        <div className="memory-gallery">
          <h2>📸 Moments Worth Celebrating</h2>
          <p>
            Here’s to the memories we’ve made and all the happy moments
            still ahead. ❤️
          </p>
          <div className="gallery-grid">
            {pranitMemories
              .slice(0, galleryExpanded ? pranitMemories.length : 4)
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
          {pranitMemories.length > 4 && (
            <button
              className="load-more-btn"
              onClick={() => setGalleryExpanded((prev) => !prev)}
            >
              {galleryExpanded
                ? 'Show less'
                : `Load more (${pranitMemories.length - 4})`}
            </button>
          )}
        </div>

        <div className="future-message">
          <h2>❤️ Our Story Continues...</h2>
          <p>
            Pranit, I’m looking forward to all the moments we haven’t
            shared yet.
          </p>
          <p>
            Whatever comes next, I’m glad I get to cheer you on and be
            by your side.
          </p>
          <p>
            The best part of a memory isn’t the place or the date.
          </p>
          <p>
            <strong>It’s getting to share it with you. ❤️</strong>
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
