import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

export type GlassShape =
  | 'chamfer'
  | 'chamfer-sm'
  | 'asymmetric'
  | 'sharp'
  | 'trapezoid'
  | 'octagon'
  | 'open-corner';

export type GlassDepth = 'subtle' | 'primary' | 'elevated';
export type GlassTint = 'clear' | 'coral';

interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GlassShape;
  depth?: GlassDepth;
  tint?: GlassTint;
  sheen?: boolean;
  interactiveGloss?: boolean;
  innerClassName?: string;
  children: React.ReactNode;
}

/**
 * Renders a sub-pixel-exact SVG specular rim & warm optical thickness contour
 * matched to the real rendered pixel dimensions of the panel, so every 45° chamfer,
 * asymmetric cut, and trapezoid angle carries a continuous optical glass bevel.
 */
const OpticalRimOverlay: React.FC<{
  shape: GlassShape;
  uid: string;
  width: number;
  height: number;
}> = ({ shape, uid, width, height }) => {
  if (shape === 'open-corner' || width < 4 || height < 4) return null;

  const gradId = `lg-rim-${uid}`;
  const w = width;
  const h = height;
  const p = 0.75; // half-stroke inset so 1.5px stroke stays crisp inside clip-path

  const renderShapePath = () => {
    switch (shape) {
      case 'chamfer': {
        const c = Math.min(20, w / 3, h / 3);
        return (
          <polygon
            points={`${c},${p} ${w - c},${p} ${w - p},${c} ${w - p},${h - c} ${w - c},${h - p} ${c},${h - p} ${p},${h - c} ${p},${c}`}
          />
        );
      }
      case 'chamfer-sm': {
        const c = Math.min(11, w / 3, h / 3);
        return (
          <polygon
            points={`${c},${p} ${w - c},${p} ${w - p},${c} ${w - p},${h - c} ${w - c},${h - p} ${c},${h - p} ${p},${h - c} ${p},${c}`}
          />
        );
      }
      case 'asymmetric': {
        const c = Math.min(28, w / 3, h / 3);
        return (
          <polygon
            points={`${c},${p} ${w - p},${p} ${w - p},${h - c} ${w - c},${h - p} ${p},${h - p} ${p},${c}`}
          />
        );
      }
      case 'trapezoid': {
        const c = Math.min(10, w / 4);
        return (
          <polygon
            points={`${c},${p} ${w - p},${p} ${w - c},${h - p} ${p},${h - p}`}
          />
        );
      }
      case 'octagon': {
        const cx = w * 0.24;
        const cy = h * 0.24;
        return (
          <polygon
            points={`${cx},${p} ${w - cx},${p} ${w - p},${cy} ${w - p},${h - cy} ${w - cx},${h - p} ${cx},${h - p} ${p},${h - cy} ${p},${cy}`}
          />
        );
      }
      case 'sharp':
      default:
        return <rect x={p} y={p} width={w - p * 2} height={h - p * 2} />;
    }
  };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="68%" stopColor="#D4C9BA" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5">
        {renderShapePath()}
      </g>
    </svg>
  );
};

export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  shape = 'chamfer',
  depth = 'primary',
  tint = 'clear',
  sheen = false,
  interactiveGloss = true,
  className = '',
  innerClassName = '',
  children,
  onPointerMove,
  ...rest
}) => {
  const uid = useId().replace(/:/g, '');
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  useEffect(() => {
    if (shape === 'open-corner' || !surfaceRef.current) return;
    const node = surfaceRef.current;

    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.w - rect.width) > 0.5 || Math.abs(prev.h - rect.height) > 0.5
          ? { w: rect.width, h: rect.height }
          : prev
      );
    };

    updateSize();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, [shape]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (interactiveGloss && surfaceRef.current && e.pointerType === 'mouse') {
        const rect = surfaceRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        surfaceRef.current.style.setProperty('--gx', `${x.toFixed(1)}%`);
        surfaceRef.current.style.setProperty('--gy', `${y.toFixed(1)}%`);
      }
      onPointerMove?.(e);
    },
    [interactiveGloss, onPointerMove]
  );

  // Open-corner mode sits bare on the architectural grid without glass fill
  if (shape === 'open-corner') {
    return (
      <div className={`open-corner-frame ${className}`} {...rest}>
        <div className={`relative z-10 ${innerClassName}`}>{children}</div>
      </div>
    );
  }

  const wrapperDepthClass =
    depth === 'elevated'
      ? 'lg-wrapper--elevated'
      : depth === 'subtle'
        ? 'lg-wrapper--subtle'
        : '';

  const surfaceDepthClass =
    depth === 'elevated'
      ? 'lg-surface--elevated'
      : depth === 'subtle'
        ? 'lg-surface--subtle'
        : '';

  const tintClass = tint === 'coral' ? 'lg-surface--coral' : '';
  const shapeClass = `lg-shape-${shape}`;

  return (
    <div className={`lg-wrapper ${wrapperDepthClass} ${className}`} {...rest}>
      <div
        ref={surfaceRef}
        onPointerMove={handlePointerMove}
        className={`lg-surface ${surfaceDepthClass} ${tintClass} ${shapeClass} h-full w-full`}
      >
        {sheen && <div aria-hidden="true" className="lg-sheen" />}
        {interactiveGloss && <div aria-hidden="true" className="lg-pointer-gloss" />}
        <div className={`relative z-10 h-full w-full ${innerClassName}`}>{children}</div>
        <OpticalRimOverlay shape={shape} uid={uid} width={size.w} height={size.h} />
      </div>
    </div>
  );
};
