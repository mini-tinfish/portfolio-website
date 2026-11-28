/*
 * Ericka's supplied historical artwork, placed in the margins like the
 * drolleries of a manuscript or the keepsakes of a scrapbook. All purely
 * decorative (alt=""); position each with a className from the page styles.
 */
import dragon400 from '../../assets/img/vignettes/vignette-medieval-400.webp';
import dragon800 from '../../assets/img/vignettes/vignette-medieval-800.webp';
import rabbit300 from '../../assets/img/vignettes/vignette-2-300.webp';
import rabbit600 from '../../assets/img/vignettes/vignette-2-600.webp';
import fox300 from '../../assets/img/vignettes/vignette-3-300.webp';
import fox600 from '../../assets/img/vignettes/vignette-3-600.webp';
import flower300 from '../../assets/img/ornaments/botanical-flower1-300.webp';
import flower600 from '../../assets/img/ornaments/botanical-flower1-600.webp';
import seal160 from '../../assets/img/ornaments/seal-wax-160.webp';
import seal312 from '../../assets/img/ornaments/seal-wax-312.webp';

const ART = {
  dragon: { small: dragon400, large: dragon800, w: 400, h: 267, sw: 400, lw: 800 },
  rabbit: { small: rabbit300, large: rabbit600, w: 300, h: 255, sw: 300, lw: 600 },
  fox: { small: fox300, large: fox600, w: 300, h: 187, sw: 300, lw: 600 },
  flower: { small: flower300, large: flower600, w: 300, h: 584, sw: 300, lw: 600 },
  seal: { small: seal160, large: seal312, w: 160, h: 202, sw: 160, lw: 312 },
};

/**
 * @param {'dragon'|'rabbit'|'fox'|'flower'|'seal'} art which piece
 * @param {string} sizes rendered width, for choosing the image file
 */
export function Marginalia({ art, sizes = '10rem', className = '', eager = false }) {
  const a = ART[art];
  return (
    <img
      className={`drollery ${className}`.trim()}
      src={a.small}
      srcSet={`${a.small} ${a.sw}w, ${a.large} ${a.lw}w`}
      sizes={sizes}
      width={a.w}
      height={a.h}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
