import portrait640 from '../../assets/img/portraits/hero-portrait-640.webp';
import portrait1000 from '../../assets/img/portraits/hero-portrait-1000.webp';
import frame700 from '../../assets/img/ornaments/frame-gilt-700.webp';
import frame1100 from '../../assets/img/ornaments/frame-gilt-1100.webp';
import { profile } from '../../data/profile.js';

/**
 * Ericka's portrait in the carved oval frame. The photograph is only cropped
 * and scaled by CSS, never altered. `sizes` is the rendered width of the frame.
 */
export default function PortraitFrame({ sizes = '16rem', className = '' }) {
  return (
    <div className={`portrait ${className}`.trim()}>
      <div className="portrait__photo">
        <img
          src={portrait640}
          srcSet={`${portrait640} 640w, ${portrait1000} 1000w`}
          sizes={sizes}
          width="640"
          height="800"
          alt={profile.portrait.alt}
          fetchPriority="high"
        />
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
