import { useId } from 'react';
import { Fleuron } from '../ornament/Ornaments.jsx';

/**
 * A titled box in a sidebar: a small collection, like a page in a commonplace
 * book. The title strip is a real heading, so the box is a labelled region.
 */
export default function SideBox({ title, children, className = '', headingLevel = 2 }) {
  const id = useId();
  const Heading = `h${headingLevel}`;
  return (
    <section className={`sidebox ${className}`.trim()} aria-labelledby={id}>
      <Heading className="sidebox__title" id={id}>
        <Fleuron turned="left" />
        <span>{title}</span>
        <Fleuron turned="right" />
      </Heading>
      <div className="sidebox__body">{children}</div>
    </section>
  );
}
