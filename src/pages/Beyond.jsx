import { pages } from '../data/pages.js';
import { profile } from '../data/profile.js';
import { cabinetContents, cabinetIntro, campus, littleCuriosities, music, pursuits, reading, travels } from '../data/cabinet.js';
import { albumById, albumPhotos, albums, photos } from '../data/photos.js';
import { caseStudyPath, projects } from '../data/projects.js';
import { books as libraryBooks, ledger as libraryLedger, readingNow } from '../data/library.js';
import { ChapterHead, SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { AlbumSet, PhotoAlbum } from '../components/media/Album.jsx';
import { MountedPhoto } from '../components/ornament/Ornaments.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { Ambience } from '../components/ornament/Ambience.jsx';

const ENTRIES = cabinetContents;

/**
 * Cabinet of Curiosities: the scrapbook itself. Unlike the other chapters,
 * it is one continuous album page (dark leather) on which things are laid,
 * rather than a stack of full-width bands:
 *
 *   opening    the title, a torn note with the introduction (signed, the fox
 *              walking along its edge) and a clipped contents tag
 *   travels    England, summer 2026: an open journal on a cloth board, a
 *              left page of programme and courses, a right page of places,
 *              a manuscript tucked behind and a fern pressed between; the
 *              study-abroad album beneath, once photographs are cleared
 *   reading    a reading record (ruled paper, the ribbon and key as its
 *              bookmark) and a catalogue card inviting you into the Personal
 *              Library, with a few real covers from the reading table;
 *              set beside
 *   music      the Wind Ensemble photograph and a short musical journal
 *   pursuits   three notes of different kinds: a recipe card with a pressed
 *              flower, a small note trimmed with lace, a plain paragraph
 *   hackathons four albums laid differently: VandyHacks XII at staggered
 *              heights, SwampHacks XII on lace, the Girls Who Code mini
 *              hackathon as a single photograph, each linking to its case
 *              study; then the NCAE Cyber Games, before and after, linking
 *              to the competition in the Professional Chronicle
 *   campus     an album of mounted photographs at different heights, the
 *              dragon perched on one; then the Zeta Tau Alpha album
 *   curios     museum-style specimen labels on a small cloth board,
 *              heralded by the rabbit
 *
 * On narrow screens everything settles into a single reading column and
 * most overlaps are removed.
 */
export default function Beyond() {
  const page = pages.find((entry) => entry.id === 'beyond');
  const travelPhotos = albumPhotos('study-abroad');
  const hackathonAlbums = albums.filter((album) => album.group === 'hackathons');
  const projectFor = (album) => projects.find((project) => project.id === album.project);
  const campusPhotos = campus.albums.flatMap(albumPhotos).filter((photo) => !campus.exclude.includes(photo.id));
  const musicPhoto = photos[music.photo];
  // a few real covers from the reading table for the library's card (cleared covers only)
  const tableCovers = readingNow.filter((book) => book.coverImage).slice(0, 5);
  const bookList = (title, books) =>
    books.length > 0 && (
      <div className="reading__list">
        <h3 className="reading__list-title">{title}</h3>
        <ul role="list">
          {books.map((book) => (
            <li key={book.title}>
              <cite>{book.title}</cite>
              {book.author && <> · {book.author}</>}
              {book.note && <span className="reading__note">{book.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    );

  return (
    <div className="cabinet surface-leather surface-leather--deep ambient-host">
      <Ambience dust="cabinet" light="window" />
      {/* ------------------------------------------------------- opening */}
      <div className="cabinet__opening">
        <div className="cabinet__title">
          <ChapterHead page={page} />
        </div>
        <div className="cabinet__note">
          <div className="paper cabinet__note-paper">
            {cabinetIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="cabinet__signature handwritten">{profile.signature}</p>
          </div>
          <Marginalia art="fox" sizes="10rem" className="cabinet__fox" />
        </div>
        <nav className="cabinet__contents paper-sheet" aria-label="In this cabinet">
          <Marginalia art="clip" sizes="4rem" className="cabinet__contents-clip" />
          <p className="cabinet__contents-title">In this cabinet</p>
          <ol role="list">
            {ENTRIES.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`}>{entry.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* ------------------------------------------------------- travels */}
      <section id="travels" className="cabinet__entry travels" aria-labelledby="travels-title">
        <SectionHeader id="travels-title" kicker="Travels & Adventures" title="England, Summer 2026" />
        <div className="journal surface-cloth">
          <Marginalia art="manuscript" sizes="14rem" className="journal__manuscript" />
          <Marginalia art="fern" sizes="7rem" className="journal__fern" />
          <article className="journal__page journal__page--left paper-sheet" aria-labelledby="programme-title">
            <p className="journal__date">
              <time dateTime={travels.dates.start}>{travels.dates.label.split(' – ')[0]}</time> –{' '}
              <time dateTime={travels.dates.end}>{travels.dates.label.split(' – ')[1]}</time>
            </p>
            <h3 className="journal__heading" id="programme-title">{travels.programme}</h3>
            <p>{travels.summary}</p>
            <h4 className="journal__subheading">Coursework</h4>
            <ul className="journal__courses" role="list">
              {travels.courses.map((course) => (
                <li key={course.code}>
                  <span className="journal__code">{course.code}</span> {course.title}
                </li>
              ))}
            </ul>
            <p className="journal__growth">{travels.growth}</p>
          </article>
          <article className="journal__page journal__page--right paper-sheet" aria-labelledby="places-title">
            <h3 className="journal__heading" id="places-title">Places along the way</h3>
            <h4 className="journal__subheading">In and around London</h4>
            <ul className="journal__places" role="list">
              {travels.london.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
            <h4 className="journal__subheading">Further afield</h4>
            <ul className="journal__further" role="list">
              {travels.further.map((place) => (
                <li key={place} className="handwritten">{place}</li>
              ))}
            </ul>
          </article>
        </div>
        <AlbumSet
          id="album-study-abroad"
          title="The travel album"
          photos={travelPhotos}
          className="album-set--travel"
          sizes={(index) => (index === 0 ? '(max-width: 47.99em) 92vw, 40rem' : '(max-width: 47.99em) 90vw, 18rem')}
          decorations={{
            0: <Marginalia art="flower" sizes="8rem" className="album__flower drollery--stir" />,
            6: <Marginalia art="fern" sizes="7rem" className="album__fern" />,
          }}
        />
      </section>

      {/* ----------------------------------------------- reading & music */}
      <div className="cabinet__pair">
        <section id="reading" className="cabinet__entry reading" aria-labelledby="reading-title">
          <SectionHeader id="reading-title" title="The Literary Corner" />
          <p className="reading__intro">{reading.intro}</p>
          <div className="reading__book">
          <div className="reading__record paper-sheet">
            <p className="reading__record-title">A reading record</p>
            <dl className="reading__fields">
              <div>
                <dt>Favourite shelves</dt>
                <dd>{reading.genres.join(' · ')}</dd>
              </div>
              <div className="reading__tally">
                <dt>{reading.record.label}</dt>
                <dd>{reading.record.figure}</dd>
              </div>
              {reading.currentlyReading && (
                <div>
                  <dt>Currently reading</dt>
                  <dd>
                    <cite>{reading.currentlyReading.title}</cite>
                    {reading.currentlyReading.author && <> · {reading.currentlyReading.author}</>}
                  </dd>
                </div>
              )}
            </dl>
            {bookList('Favourites', reading.favourites)}
            {bookList('Recommendations', reading.recommendations)}
            {reading.reflections.map((reflection) => (
              <p className="reading__reflection" key={reflection}>{reflection}</p>
            ))}
          </div>
            <Marginalia art="ribbon" className="reading__ribbon drollery--breeze drollery--breeze-late" />
          </div>
          {/* A catalogue card: the way into the Personal Library */}
          <aside className="library-card paper-sheet" aria-labelledby="library-card-title">
            <p className="library-card__kicker">From the shelves</p>
            <h3 className="library-card__title" id="library-card-title">The Personal Library</h3>
            <p className="library-card__counts">
              {libraryBooks.length} volumes · {libraryLedger.read} read · {libraryLedger.reading} in progress
            </p>
            {tableCovers.length > 0 && (
              <div className="library-card__covers" aria-hidden="true">
                {tableCovers.map((book) => (
                  <img
                    key={book.id}
                    src={book.coverImage.files[0][0]}
                    srcSet={book.coverImage.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
                    sizes="4.5rem"
                    width={book.coverImage.width}
                    height={book.coverImage.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            )}
            <p className="library-card__link">
              <ChapterLink to="/beyond/library/">Step into the Personal Library</ChapterLink>
            </p>
            <p className="library-card__source">Brought over from my Goodreads library</p>
          </aside>
        </section>

        <section id="music" className="cabinet__entry music" aria-labelledby="music-title">
          <SectionHeader id="music-title" title="Musical Notes" />
          {musicPhoto && <MountedPhoto photo={musicPhoto} sizes="(max-width: 47.99em) 80vw, 17rem" className="music__photo" />}
          <p className="music__intro">{music.intro}</p>
          <dl className="music__notes">
            {music.notes.map((note) => (
              <div key={note.label}>
                <dt>{note.label}</dt>
                <dd>{note.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* ------------------------------------------------------ pursuits */}
      <section id="pursuits" className="cabinet__entry pursuits" aria-labelledby="pursuits-title">
        <SectionHeader id="pursuits-title" title="Creative Pursuits" />
        <div className="pursuits__layout">
          {pursuits.map((pursuit) => (
            <article className={`pursuit pursuit--${pursuit.id}`} key={pursuit.id} aria-labelledby={`${pursuit.id}-title`}>
              {pursuit.id === 'baking' && <Marginalia art="flower" sizes="7rem" className="pursuit__flower drollery--stir drollery--stir-late" />}
              <div className={`pursuit__body${pursuit.id === 'design' ? '' : ' paper-sheet'}`}>
                <h3 className="pursuit__title" id={`${pursuit.id}-title`}>{pursuit.title}</h3>
                <p>{pursuit.text}</p>
                {pursuit.id === 'design' && (
                  <p className="pursuit__link">
                    <ChapterLink to="/projects/#catalogue">See the catalogue of works</ChapterLink>
                  </p>
                )}
              </div>
              {pursuit.id === 'knitting' && <Marginalia art="lace" sizes="20rem" className="pursuit__lace" />}
            </article>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- hackathons */}
      <section id="hackathons" className="cabinet__entry hackathons" aria-labelledby="hackathons-title">
        <SectionHeader id="hackathons-title" title="Hackathon & Competition Albums" />
        <div className="hackathons__shelf">
          {hackathonAlbums.map((album) => {
            const project = projectFor(album);
            return (
              <AlbumSet
                key={album.id}
                id={`album-${album.id}`}
                title={album.title}
                photos={albumPhotos(album.id)}
                className={`album-set--${album.id}`}
                link={project ? { to: caseStudyPath(project), label: `The ${project.title} case study` } : album.link}
                sizes={['gwc-mini-hackathon', 'ncae'].includes(album.id) ? '(max-width: 47.99em) 90vw, 26rem' : '(max-width: 47.99em) 90vw, 19rem'}
                decorations={
                  album.id === 'swamphacks'
                    ? { 0: <Marginalia art="lace" sizes="22rem" className="album__lace" /> }
                    : {}
                }
              />
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------- campus */}
      <section id="campus" className="cabinet__entry campus" aria-labelledby="campus-title">
        <SectionHeader id="campus-title" title="Life on Campus" />
        <p className="campus__intro">{campus.intro}</p>
        <PhotoAlbum
          photos={campusPhotos}
          label="Photographs from campus"
          className="album--campus"
          sizes="(max-width: 47.99em) 90vw, 17rem"
          decorations={{ 1: <Marginalia art="dragon" sizes="8rem" className="campus__dragon" /> }}
        />
        <AlbumSet
          id="album-zeta-tau-alpha"
          title="Zeta Tau Alpha"
          photos={albumPhotos('zeta-tau-alpha')}
          groups={albumById('zeta-tau-alpha').groups}
          className="album-set--zta"
          sizes="(max-width: 47.99em) 90vw, 24rem"
        />
      </section>

      {/* --------------------------------------------- little curiosities */}
      <section id="curiosities" className="cabinet__entry curios-board surface-cloth" aria-labelledby="curiosities-title">
        <Marginalia art="rabbit" sizes="7rem" className="curios-board__herald" />
        <SectionHeader id="curiosities-title" title="Little Curiosities" />
        <ol className="specimens" role="list">
          {littleCuriosities.map((curio, index) => (
            <li className="specimen paper-sheet" key={curio.id}>
              <p className="specimen__number" aria-hidden="true">No. {index + 1}</p>
              <h3 className="specimen__title">{curio.title}</h3>
              <p className="specimen__text">{curio.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="chapter-turn cabinet__turn">
        <ChapterLink to="/contact/">Chapter V · Correspondence</ChapterLink>
      </p>
    </div>
  );
}
