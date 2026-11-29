/*
 * Ericka's supplied historical artwork and keepsakes, placed like the
 * drolleries of a manuscript or the layers of a scrapbook. All purely
 * decorative (alt=""); position each with a className from the page styles.
 */
import dragon400 from '../../assets/img/drolleries/drollery-dragon-400.webp';
import dragon800 from '../../assets/img/drolleries/drollery-dragon-800.webp';
import rabbit300 from '../../assets/img/drolleries/drollery-rabbit-300.webp';
import rabbit600 from '../../assets/img/drolleries/drollery-rabbit-600.webp';
import fox300 from '../../assets/img/drolleries/drollery-fox-300.webp';
import fox600 from '../../assets/img/drolleries/drollery-fox-600.webp';
import flower300 from '../../assets/img/botanicals/botanical-pressed-flower-300.webp';
import flower600 from '../../assets/img/botanicals/botanical-pressed-flower-600.webp';
import roses300 from '../../assets/img/botanicals/botanical-roses-300.webp';
import roses600 from '../../assets/img/botanicals/botanical-roses-600.webp';
import fern300 from '../../assets/img/botanicals/botanical-fern-300.webp';
import fern600 from '../../assets/img/botanicals/botanical-fern-600.webp';
import seal160 from '../../assets/img/ornaments/seal-wax-160.webp';
import seal312 from '../../assets/img/ornaments/seal-wax-312.webp';
import ribbon149 from '../../assets/img/ornaments/ribbon-bookmark-149.webp';
import clip140 from '../../assets/img/ornaments/ornament-paperclip-140.webp';
import clip283 from '../../assets/img/ornaments/ornament-paperclip-283.webp';
import lace800 from '../../assets/img/ornaments/ornament-lace-800.webp';
import lace1200 from '../../assets/img/ornaments/ornament-lace-1200.webp';
import manuscript400 from '../../assets/img/textures/paper-manuscript-400.webp';
import manuscript735 from '../../assets/img/textures/paper-manuscript-735.webp';

/* [file, width] pairs, smallest first; w/h are the intrinsic size of the first. */
const ART = {
  dragon: { files: [[dragon400, 400], [dragon800, 800]], w: 400, h: 267 },
  rabbit: { files: [[rabbit300, 300], [rabbit600, 600]], w: 300, h: 255 },
  fox: { files: [[fox300, 300], [fox600, 600]], w: 300, h: 187 },
  flower: { files: [[flower300, 300], [flower600, 600]], w: 300, h: 584 },
  roses: { files: [[roses300, 300], [roses600, 600]], w: 300, h: 490 },
  fern: { files: [[fern300, 300], [fern600, 600]], w: 300, h: 504 },
  seal: { files: [[seal160, 160], [seal312, 312]], w: 160, h: 202 },
  ribbon: { files: [[ribbon149, 149]], w: 149, h: 958 },
  clip: { files: [[clip140, 140], [clip283, 283]], w: 140, h: 115 },
  lace: { files: [[lace800, 800], [lace1200, 1200]], w: 800, h: 76 },
  manuscript: { files: [[manuscript400, 400], [manuscript735, 735]], w: 400, h: 536 },
};

/**
 * @param {keyof ART} art which piece
 * @param {string} sizes rendered width, for choosing the image file
 */
export function Marginalia({ art, sizes = '10rem', className = '', eager = false }) {
  const a = ART[art];
  return (
    <img
      className={`drollery ${className}`.trim()}
      src={a.files[0][0]}
      srcSet={a.files.length > 1 ? a.files.map(([file, w]) => `${file} ${w}w`).join(', ') : undefined}
      sizes={a.files.length > 1 ? sizes : undefined}
      width={a.w}
      height={a.h}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
