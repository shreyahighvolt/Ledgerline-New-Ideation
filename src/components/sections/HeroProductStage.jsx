import { useState } from 'react';
import { Play } from 'lucide-react';
import { videos } from '../../data/videos';

const ORDER = ['invoice-to-cash', 'invoice-to-pay', 'team-expenses', 'bank-to-books'];

const TABS = ORDER.map((slug) => videos.find((video) => video.slug === slug)).filter(Boolean);

export default function HeroProductStage() {
  const [slug, setSlug] = useState(TABS[0].slug);
  const [playing, setPlaying] = useState(false);
  const current = TABS.find((video) => video.slug === slug) || TABS[0];

  return (
    <div className="fh-showcase">
      <div className="fh-glass" role="tablist" aria-label="Products">
        {TABS.map((video) => {
          const on = video.slug === current.slug;
          return (
            <button
              key={video.slug}
              type="button"
              role="tab"
              aria-selected={on}
              className={on ? 'is-on' : ''}
              onClick={() => {
                setSlug(video.slug);
                setPlaying(false);
              }}
            >
              {video.title}
            </button>
          );
        })}
      </div>
      <div className="fh-stage">
        <div className="fh-hero-video">
          {playing ? (
            <iframe
              key={current.embed}
              src={current.embed}
              title={current.title}
              allow="clipboard-write; fullscreen; autoplay"
              allowFullScreen
            />
          ) : (
            <button type="button" className="fh-hero-poster" onClick={() => setPlaying(true)} aria-label={`Play ${current.title}`}>
              <img src={current.image} alt={current.alt} />
              <span className="fh-video-play" aria-hidden="true">
                <Play size={18} fill="currentColor" strokeWidth={0} />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
