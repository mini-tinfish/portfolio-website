import { Link } from 'react-router';
import { profile } from '../../data/profile.js';
import banner900 from '../../assets/img/banners/banner-illustration-900.webp';
import banner1400 from '../../assets/img/banners/banner-illustration-1400.webp';
import banner1800 from '../../assets/img/banners/banner-illustration-1800.webp';
import plate800 from '../../assets/img/ornaments/frame-nameplate-800.webp';
import plate1109 from '../../assets/img/ornaments/frame-nameplate-1109.webp';

/**
 * An illustrated scrapbook cover: the landscape painting with Ericka's name
 * set in the cream interior of the gilded nameplate and her professional
 * subtitle beneath it. The nameplate keeps its own proportions; text inside
 * it is sized in container units so it always sits within the cream panel.
 * On the homepage the name is the page's <h1>; elsewhere it links home.
 */
export default function Masthead({ isHome }) {
  const Name = isHome ? 'h1' : 'p';

  return (
    <header className="masthead">
      <div className="masthead__scene" aria-hidden="true">
        <img
          src={banner1400}
          srcSet={`${banner900} 900w, ${banner1400} 1400w, ${banner1800} 1800w`}
          sizes="(max-width: 78rem) 100vw, 78rem"
          width="1400"
          height="389"
          alt=""
          fetchPriority="high"
        />
      </div>

      <div className="identity">
        <div className="nameplate">
          <img
            className="nameplate__frame"
            src={plate1109}
            srcSet={`${plate800} 800w, ${plate1109} 1109w`}
            sizes="(max-width: 47.99em) 92vw, 44rem"
            width="1109"
            height="359"
            alt=""
          />
          <Name className="nameplate__name">
            {isHome ? (
              profile.name
            ) : (
              <Link className="nameplate__home" to="/">
                {profile.name}
                <span className="visually-hidden"> (home)</span>
              </Link>
            )}
          </Name>
        </div>
        <p className="identity__byline">
          <span className="identity__field">{profile.field}</span>
        </p>
      </div>
    </header>
  );
}
