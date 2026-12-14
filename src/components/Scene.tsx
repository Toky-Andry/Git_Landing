'use client';

import dynamic from 'next/dynamic';

const SceneInner = dynamic(() => import('./SceneInner'), {
  ssr: false,
  loading: () => <div className="scene-fallback" />,
});

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <SceneInner />
    </div>
  );
}
