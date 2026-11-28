import { pages } from '../data/pages.js';
import { ChapterHead } from '../components/content/Headings.jsx';
import { DraftNote } from '../components/content/Text.jsx';

/**
 * Plain shell for chapters still in preparation. Each page already has its
 * own route, pre-rendered file and title; its own composition (journal,
 * ledger, plates, cabinet, letter) follows in a later phase. `children`
 * previews the content already held in src/data.
 */
export default function ChapterStub({ pageId, children }) {
  const page = pages.find((entry) => entry.id === pageId);
  return (
    <div className={`chapter chapter--${page.id}`}>
      <ChapterHead page={page} />
      <div className="chapter__body">
        <DraftNote>This chapter is in preparation. Its own design follows once the homepage is approved.</DraftNote>
        {children}
      </div>
    </div>
  );
}
