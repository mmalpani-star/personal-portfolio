'use client';

import { useRef, useState } from 'react';
import { InspectControls, useLazyStage } from '@/components/projects/ModelShowcase';
import showcase from '@/components/projects/ModelShowcase.module.css';
import type { Stage } from '@/lib/three/scenes';

/** A project page's hero as a 3D model on a slow turntable, with the same Rotate & zoom controls as the Projects tiles. */
export function HeroModel({ src, topNode, label, className }: { src: string; topNode?: string; label: string; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inspecting, setInspecting] = useState(false);
  const { status, stageRef } = useLazyStage<Stage>(hostRef, canvasRef, async (canvas, reduced) => {
    const { createTurntableStage } = await import('@/lib/three/scenes');
    return createTurntableStage({ canvas, reducedMotion: reduced, src, topNode });
  });
  const toggle = () => {
    const next = !inspecting;
    setInspecting(next);
    stageRef.current?.setInspect(next);
  };
  return (
    <div ref={hostRef} className={className} style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
      <canvas ref={canvasRef} className={showcase.canvas} data-inspecting={inspecting} role="img" aria-label={label} />
      {status === 'loading' ? <span className={showcase.loading}>Loading model…</span> : null}
      {status === 'failed' ? <span className={showcase.loading}>The 3D model could not be loaded.</span> : null}
      {status === 'ready' ? <InspectControls stage={stageRef} inspecting={inspecting} onToggle={toggle} /> : null}
    </div>
  );
}
