import ChapterStub from './ChapterStub.jsx';
import { curiosities, gallery, presently } from '../data/curiosities.js';

export default function Beyond() {
  return (
    <ChapterStub pageId="beyond">
      <h2 className="chapter__subhead">Curiosities</h2>
      <ul className="chapter__list" role="list">
        {curiosities.map((curio) => (
          <li key={curio.id}>
            <strong>{curio.label}</strong> · {curio.note}
          </li>
        ))}
      </ul>
      <h2 className="chapter__subhead">Currently</h2>
      <ul className="chapter__list" role="list">
        {presently.map((item) => (
          <li key={item.id}>
            <strong>{item.label}</strong> · {item.value ?? 'to be supplied'}
          </li>
        ))}
      </ul>
      <h2 className="chapter__subhead">Photographs to be mounted</h2>
      <ul className="chapter__list" role="list">
        {gallery.map((photo) => (
          <li key={photo.id}>
            <strong>{photo.title}</strong> · {photo.date}
          </li>
        ))}
      </ul>
    </ChapterStub>
  );
}
