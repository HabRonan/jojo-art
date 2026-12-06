import type { Img } from '@/lib/types';

/**
 * Shows the work at true scale beside a three-seat sofa (210 cm wide), hung at gallery height.
 * Everything is drawn in centimetres, so proportions are accurate for any size of work.
 */
export default function RoomView({ img, widthCm, heightCm, alt }: { img: Img; widthCm: number; heightCm: number; alt: string }) {
  const top = 16;
  const floorBand = 9;
  const sofaH = 85;
  const gap = 16;
  const center = Math.max(150, sofaH + gap + heightCm / 2);
  const H = center + heightCm / 2 + top + floorBand;
  const W = Math.max(H * 1.5, widthCm + 60);
  const floorY = H - floorBand;
  const cx = W / 2;
  const cy = floorY - center;
  const src = `/_next/image?url=${encodeURIComponent(img.url)}&w=1080&q=78`;

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${alt}, shown at scale above a sofa`} className="block h-auto w-full">
        <rect width={W} height={floorY} fill="#ece9e3" />
        <rect y={floorY} width={W} height={floorBand} fill="#d9d4c9" />
        <rect y={floorY - 1.2} width={W} height={1.2} fill="#cfc9bc" />
        {/* the work: soft shadow on the wall, then the painting */}
        <rect x={cx - widthCm / 2 + 1.4} y={cy - heightCm / 2 + 2.2} width={widthCm} height={heightCm} fill="#000" opacity="0.14" />
        <image href={src} x={cx - widthCm / 2} y={cy - heightCm / 2} width={widthCm} height={heightCm} preserveAspectRatio="xMidYMid slice" />
        {/* sofa, 210 cm wide */}
        <ellipse cx={cx} cy={floorY} rx={108} ry={3.2} fill="#000" opacity="0.1" />
        <rect x={cx - 95} y={floorY - sofaH} width={190} height={47} rx={12} fill="#b3a998" />
        <rect x={cx - 105} y={floorY - 62} width={24} height={50} rx={9} fill="#a89e8d" />
        <rect x={cx + 81} y={floorY - 62} width={24} height={50} rx={9} fill="#a89e8d" />
        <rect x={cx - 84} y={floorY - 46} width={168} height={30} rx={7} fill="#c5bcae" />
        {[-96, 90].map((dx) => (
          <rect key={dx} x={cx + dx} y={floorY - 12} width={6} height={12} fill="#7d7567" />
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-graphite">Shown at scale beside a 210 cm sofa, hung at gallery height.</figcaption>
    </figure>
  );
}
