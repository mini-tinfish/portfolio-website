import { Link } from 'react-router';
import { Fleuron, LancetWindow, Swash } from '../ornament/Ornaments.jsx';
import { profile } from '../../data/profile.js';
import emblem160 from '../../assets/img/brand/emblem-tinfish-160.webp';
import emblem480 from '../../assets/img/brand/emblem-tinfish-480.webp';

/**
 * Illustrated masthead: a title page set between two Gothic lancet windows
 * glazed with the botanical wallpaper; the fish swims out of the left one.
 * On the homepage the name is the page's <h1>; elsewhere it links home.
 */
export default function Masthead({ isHome }) {
  const Name = isHome ? 'h1' : 'p';
  const nameText = <span className="masthead__name-text gilt">{profile.name}</span>;

  return (
    <header className="masthead">
      <LancetWindow className="masthead__window masthead__window--left" />

      <div className="masthead__title">
        <p className="masthead__kicker">{profile.titlePageKicker}</p>
        <Name className="masthead__name">
          {isHome ? (
            nameText
          ) : (
            <Link className="masthead__home" to="/">
              {nameText}
              <span className="visually-hidden"> (home)</span>
            </Link>
          )}
        </Name>
        <Swash className="masthead__swash" />
        <p className="masthead__alias">
          <span className="masthead__alias-label">otherwise known as</span>{' '}
          <span className="masthead__alias-name">{profile.alias}</span>
        </p>
        <p className="masthead__field">
          <Fleuron turned="left" />
          <span>{profile.field}</span>
          <Fleuron turned="right" />
        </p>
      </div>

      <LancetWindow className="masthead__window masthead__window--right" />

      <img
        className="masthead__emblem"
        src={emblem480}
        srcSet={`${emblem160} 160w, ${emblem480} 480w`}
        sizes="(max-width: 47.99em) 7rem, 10rem"
        width="480"
        height="224"
        alt=""
      />
    </header>
  );
}
