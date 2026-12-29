import React from 'react';

interface GeometricGridCanvasProps {
  /** Subtle scale ref controlled during intro exit transition */
  gridRef?: React.RefObject<HTMLDivElement | null>;
  /** Drift gently on StartExperience; keep crisp & GPU-cached during main scrolling so backdrop-filter never stutters */
  animateDrift?: boolean;
  reducedMotion: boolean;
}

/**
 * Pure edge-to-edge architectural geometric grid.
 * Strictly obeys the grid-only background rule: zero blobs, spheres, scenery, or 3D objects.
 */
export const GeometricGridCanvas: React.FC<GeometricGridCanvasProps> = ({
  gridRef,
  animateDrift = false,
  reducedMotion,
}) => {
  const shouldDrift = animateDrift && !reducedMotion;

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EBE7DD]"
    >
      {/* Primary & major architectural grid lines */}
      <div
        className={`geo-grid-layer ${shouldDrift ? 'geo-grid-layer--animated' : ''}`}
      />

      {/* Sparse intersection micro-points at 192px major intervals */}
      <div
        className={`geo-grid-crosshairs ${shouldDrift ? 'geo-grid-crosshairs--animated' : ''}`}
      />

      {/* Subtle warm white + peach cursor illumination (desktop only, hidden on mobile & reduced motion) */}
      {!reducedMotion && <div className="geo-grid-pointer-light" />}
    </div>
  );
};
