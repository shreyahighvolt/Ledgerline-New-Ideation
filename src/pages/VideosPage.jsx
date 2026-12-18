import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Play } from 'lucide-react';
import Header from '../components/layout/Header';
import { demoEmbed, demoPoster, interactiveDemos, videos } from '../data/videos';
import '../fuse-home.css';

export default function VideosPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('play') || '';
  const [requestedKind, requestedSlug] = requested.split(':');
  const initial =
    requestedKind === 'demo'
      ? interactiveDemos.find((item) => item.slug === requestedSlug)
      : videos.find((item) => item.slug === requestedSlug);
  const [active, setActive] = useState(initial ? { ...initial, kind: requestedKind === 'demo' ? 'demo' : 'video' } : null);

  useEffect(() => {
    document.title = 'Videos — Ledgerline';
    window.scrollTo(0, 0);
  }, []);

  const select = (item, kind) => {
    setActive({ ...item, kind });
    setParams({ play: `${kind}:${item.slug}` }, { replace: true });
    window.requestAnimationFrame(() => {
      document.getElementById('player')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const embedSrc = active ? active.embed || demoEmbed(active.id) : '';

  return (
    <div className="fuse-page">
      <Header />
      <main className="fuse">
        <section className="fh-library">
          <div className="fh-wrap">
            <p className="fh-kicker">Watch</p>
            <h1 className="fh-h2">Videos and interactive demos</h1>
            <p className="fh-lead">
              Product videos for each workflow, and click-through demos you can try yourself.
            </p>

            {active ? (
              <div className="fh-player" id="player">
                <iframe
                  key={embedSrc}
                  src={embedSrc}
                  title={active.title}
                  allow="clipboard-write; fullscreen; autoplay"
                  allowFullScreen
                />
              </div>
            ) : null}

            <div className="fh-library-block">
              <h2>Videos</h2>
              <div className="fh-library-grid">
                {videos.map((video) => (
                  <button
                    className={`fh-video-card${active?.kind === 'video' && active.slug === video.slug ? ' is-on' : ''}`}
                    key={video.slug}
                    type="button"
                    onClick={() => select(video, 'video')}
                  >
                    <span className="fh-video-thumb">
                      <img src={video.image} alt={video.alt} />
                      <span className="fh-video-play" aria-hidden="true">
                        <Play size={16} fill="currentColor" strokeWidth={0} />
                      </span>
                    </span>
                    <h3>{video.title}</h3>
                    <p>{video.info}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="fh-library-block">
              <h2>Interactive demos</h2>
              <div className="fh-library-grid">
                {interactiveDemos.map((demo) => (
                  <button
                    className={`fh-video-card${active?.kind === 'demo' && active.slug === demo.slug ? ' is-on' : ''}`}
                    key={demo.slug}
                    type="button"
                    onClick={() => select(demo, 'demo')}
                  >
                    <span className="fh-video-thumb">
                      <img
                        src={demo.image || demoPoster(demo.id)}
                        alt=""
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src =
                            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=960&h=600&q=80';
                        }}
                      />
                      <span className="fh-video-play" aria-hidden="true">
                        <Play size={16} fill="currentColor" strokeWidth={0} />
                      </span>
                    </span>
                    <h3>{demo.title}</h3>
                    <p>{demo.info}</p>
                  </button>
                ))}
              </div>
            </div>

            <p className="fh-library-back">
              <Link to="/">Back to home</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
