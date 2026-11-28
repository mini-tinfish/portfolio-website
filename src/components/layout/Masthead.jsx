import { Link } from 'react-router';
import { profile } from '../../data/profile.js';
import banner900 from '../../assets/img/banners/banner-illustration-900.webp';
import banner1400 from '../../assets/img/banners/banner-illustration-1400.webp';
import banner1800 from '../../assets/img/banners/banner-illustration-1800.webp';
import emblem160 from '../../assets/img/brand/emblem-tinfish-160.webp';
import emblem480 from '../../assets/img/brand/emblem-tinfish-480.webp';

/**
 * A scrapbook cover: Ericka's landscape painting with her name on a
 * parchment label pasted over it, the alias signed beneath, and the fish
 * swimming in from the painting. On the homepage the name is the page's
 * <h1>; on other pages it links home.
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

      <div className="masthead__label paper">
        <img
          className="masthead__emblem"
          src={emblem480}
          srcSet={`${emblem160} 160w, ${emblem480} 480w`}
          sizes="8rem"
          width="480"
          height="224"
          alt=""
        />
        <Name className="masthead__name">
          {isHome ? (
            profile.name
          ) : (
            <Link className="masthead__home" to="/">
              {profile.name}
              <span className="visually-hidden"> (home)</span>
            </Link>
          )}
        </Name>
        <p className="masthead__byline">
          <span className="masthead__alias">{profile.alias}</span>
          <span className="masthead__field">{profile.field}</span>
        </p>
      </div>
    </header>
  );
}
