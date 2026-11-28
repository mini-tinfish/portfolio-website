import portrait640 from '../../assets/img/portraits/hero-portrait-640.webp';
import portrait1000 from '../../assets/img/portraits/hero-portrait-1000.webp';
import frame700 from '../../assets/img/ornaments/frame-gilt-700.webp';
import frame1100 from '../../assets/img/ornaments/frame-gilt-1100.webp';
import { profile } from '../../data/profile.js';

/**
 * Ericka's portrait hung in the carved oval frame, with a brass nameplate.
 * The photograph is only cropped and scaled by CSS: never altered.
 * `sizes` describes the rendered width of the frame for responsive images.
 */
export default function PortraitFrame({ sizes = '15rem', className = '' }) {
  return (
    <figure className={`portrait ${className}`.trim()}>
      <div className="portrait__frame">
        <svg className="portrait__cords" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <line x1="50" y1="0" x2="23" y2="100" />
          <line x1="50" y1="0" x2="77" y2="100" />
        </svg>
        <span className="portrait__hook" aria-hidden="true" />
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
      <figcaption className="portrait__caption">
        <span className="portrait__plaque">{profile.plaqueName}</span>
        <span className="marginal-note portrait__note" aria-hidden="true">{profile.portrait.note}</span>
      </figcaption>
    </figure>
  );
}
