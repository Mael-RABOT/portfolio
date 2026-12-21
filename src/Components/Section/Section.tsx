import React from 'react';
import { mm } from '../../theme/glyphs';

interface SectionProps {
  /** Anchor, also used by the rail */
  id: string;
  /** "01", shown in the inverted number block and in the rail */
  num: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  /** Hide the visible head (the hero, for example), the rail still lists the section */
  bare?: boolean;
}

/**
 * Numbered page section. The rail (Components/Layout) lists every `[data-section]` of the page
 * and marks the one being read.
 */
export const Section: React.FC<SectionProps> = ({ id, num, title, children, className = '', bare }) => (
  <section
    id={id}
    className={`section ${className}`}
    data-section={title}
    data-num={num}
    aria-labelledby={bare ? undefined : `${id}-title`}
    aria-label={bare ? title : undefined}
  >
    {!bare && (
      <h2 className="sh" id={`${id}-title`}>
        <span className="sh__n" aria-hidden="true">{num}</span>
        <span className="sh__t">{mm(title)}</span>
      </h2>
    )}
    {children}
  </section>
);

interface DimsProps {
  /** Display text; each line is stacked */
  lines: string[];
  /** Label sitting on the horizontal dimension line */
  label: string;
  className?: string;
  as?: 'h1' | 'div';
}

/** Title with dimension lines on its left and under it, like a technical drawing (lab h4). */
export const Dims: React.FC<DimsProps> = ({ lines, label, className = '', as = 'div' }) => {
  const Title = as;
  return (
    <div className={`dims ${className}`}>
      <Title className="dims__title d">
        {lines.map((line, i) => (
          <React.Fragment key={line}>
            {i > 0 && <br />}
            {mm(line)}
          </React.Fragment>
        ))}
      </Title>
      <span className="dims__v" aria-hidden="true" />
      <span className="dims__h">
        <span>{mm(label)}</span>
      </span>
    </div>
  );
};

interface PageHeadProps {
  title: string;
  /** Label on the dimension line */
  label: string;
  /** Text in the left column, bottom-aligned */
  lead?: React.ReactNode;
}

/** Head of an inner page: h1 on the right with dimension lines, optional lead on the left. */
export const PageHead: React.FC<PageHeadProps> = ({ title, label, lead }) => (
  <header className="page-head">
    <div className="page-head__lead">{lead}</div>
    <Dims as="h1" lines={[title]} label={label} />
  </header>
);

/** Two columns aligned on the column guide: aside (34%) and content. */
export const Cols: React.FC<{ aside?: React.ReactNode; children: React.ReactNode; className?: string }> = ({ aside, children, className = '' }) => (
  <div className={`cols ${className}`}>
    <div className="cols__aside">{aside}</div>
    <div>{children}</div>
  </div>
);
