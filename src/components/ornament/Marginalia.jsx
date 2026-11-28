import dragon400 from '../../assets/img/vignettes/vignette-medieval-400.webp';
import dragon800 from '../../assets/img/vignettes/vignette-medieval-800.webp';

/** The winged dragon: playful marginalia, purely decorative. */
export function Dragon({ className = '' }) {
  return (
    <img
      className={`marginalia marginalia--dragon ${className}`.trim()}
      src={dragon400}
      srcSet={`${dragon400} 400w, ${dragon800} 800w`}
      sizes="12rem"
      width="400"
      height="267"
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}
