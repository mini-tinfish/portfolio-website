import frame700 from '../../assets/img/ornaments/frame-gilt-700.webp';
import frame1100 from '../../assets/img/ornaments/frame-gilt-1100.webp';
import { profile } from '../../data/profile.js';
import register from '../../assets/img/published.json';

/* The portrait is published only through scripts/approved-assets.json
   ("hero-portrait"); its web copies are listed in published.json. */
const files = import.meta.glob('../../assets/img/portraits/*.webp', { eager: true, import: 'default' });
const copies = Object.entries(register)
  .filter(([path, entry]) => entry.asset === 'hero-portrait' && files[`../../assets/img/${path}`])
  .map(([path, entry]) => ({ src: files[`../../assets/img/${path}`], width: entry.width, height: entry.height }))
  .sort((a, b) => a.width - b.width);

/**
 * Ericka's portrait in the carved oval frame. The photograph is only cropped
 * and scaled by CSS, never altered. `sizes` is the rendered width of the frame;
 * `photoSizes` allows for the photograph being magnified inside the oval.
 */
export default function PortraitFrame({ sizes = '16rem', photoSizes = sizes, className = '' }) {
  return (
    <div className={`portrait ${className}`.trim()}>
      <div className="portrait__photo">
        {copies.length > 0 && (
          <img
            src={copies[0].src}
            srcSet={copies.map((copy) => `${copy.src} ${copy.width}w`).join(', ')}
            sizes={photoSizes}
            width={copies[0].width}
            height={copies[0].height}
            alt={profile.portrait.alt}
            fetchPriority="high"
          />
        )}
      </div>
      <img
        className="portrait__gilt"
        src={frame700}
        srcSet={`${frame700} 700w, ${frame1100} 1100w`}
        sizes={sizes}
        width="700"
        height="875"
        alt=""
      />
    </div>
  );
}
