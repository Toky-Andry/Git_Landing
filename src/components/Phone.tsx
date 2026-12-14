'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Apercu 3D du telephone : l ecran reprend l interface de GitMobile.
 * La carte s incline avec la souris (desktop) et tourne un peu toute seule.
 */
export default function Phone() {
  const frame = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 6, y: -16 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();

    const onMove = (event: PointerEvent) => {
      const node = frame.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setTilt({ x: 6 - py * 12, y: -16 + px * 18 }),
      );
    };

    const idle = () => {
      const t = (performance.now() - start) / 1000;
      setTilt({ x: 6 + Math.sin(t * 0.6) * 2, y: -16 + Math.sin(t * 0.4) * 5 });
      raf = requestAnimationFrame(idle);
    };
    raf = requestAnimationFrame(idle);

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="phone-stage">
      <div className="phone-glow" />
      <div
        ref={frame}
        className="phone-frame"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="phone-screen">
          <div className="phone-status">
            <span>9:41</span>
            <span className="phone-notch" />
            <span>100%</span>
          </div>

          <div className="phone-head">
            <span className="phone-mark">
              <i />
              <b />
              <i className="big" />
            </span>
            <span>
              <strong>GitMobile</strong>
              <small>Un bouton, un point vert.</small>
            </span>
          </div>

          <div className="phone-card">
            <div className="phone-card-head">
              <small>Token GitHub</small>
              <span className="phone-badge">@toky</span>
            </div>
            <div className="phone-input">github_pat_••••••••••</div>
            <button className="phone-btn blue" type="button">
              Enregistrer le token
            </button>
          </div>

          <div className="phone-card">
            <small>Message de commit</small>
            <div className="phone-input">chore: activite du jour</div>
          </div>

          <div className="phone-section">
            <small>Repos (2)</small>
            <span className="phone-add">+ Ajouter</span>
          </div>

          {[
            { name: 'toky/Git_mobile', mode: 'ligne log.md', done: true },
            { name: 'toky/portfolio', mode: 'commit vide', done: false },
          ].map((repo) => (
            <div className="phone-repo" key={repo.name}>
              <div className="phone-repo-head">
                <strong>{repo.name}</strong>
                <span>Retirer</span>
              </div>
              <div className="phone-chips">
                <em>main</em>
                <em className="active">{repo.mode}</em>
              </div>
              <button className="phone-btn green" type="button">
                Commit &amp; Push
              </button>
              {repo.done ? (
                <small className="phone-ok">OK · commit 900b3d5 pousse</small>
              ) : null}
            </div>
          ))}

          <div className="phone-toast">Point vert fait : toky/Git_mobile</div>
        </div>
      </div>
    </div>
  );
}
