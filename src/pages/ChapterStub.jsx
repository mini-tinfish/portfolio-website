import { pages } from '../data/pages.js';
import { ChapterHead } from '../components/content/Headings.jsx';
import { Corners } from '../components/ornament/Ornaments.jsx';
import { DraftNote } from '../components/content/Text.jsx';

/**
 * Shared shell for chapters still in preparation. Each page already has its
 * own route, pre-rendered file, title and chapter opening; its full design
 * follows in a later phase. `children` previews the content held in src/data.
 */
export default function ChapterStub({ pageId, children }) {
  const page = pages.find((entry) => entry.id === pageId);
  return (
    <div className={`chapter chapter--${page.id}`}>
      <ChapterHead page={page} />
      <section className="opening chapter__panel" aria-label="Chapter in preparation">
        <Corners className="opening__corners" />
        <DraftNote>This chapter is in preparation. Its full design follows once the new homepage is approved.</DraftNote>
        <div className="chapter__preview">{children}</div>
      </section>
    </div>
  );
}
