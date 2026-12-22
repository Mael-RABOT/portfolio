import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cssColors as c, fonts } from '../../theme/theme.const';
import { mm } from '../../theme/glyphs';

// Colours go through `style` (CSS variables don't work in SVG presentation attributes)

type NodeId =
  | 'lcp' | 'cli' | 'huri' | 'custom'
  | 'core' | 'control' | 'backends' | 'addons'
  | 'so101' | 'inmoov' | 'more';

type Column = 'interfaces' | 'core' | 'robots';

interface DiagramNode {
  id: NodeId;
  column: Column;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Dashed outline: "open slot", more to come */
  ghost?: boolean;
  /** Row drawn inside the core block */
  inner?: boolean;
}

// Layout (SVG units). Interfaces, core, robots, left to right.
const COL = {
  interfaces: { x: 10, w: 170 },
  core: { x: 250, w: 260 },
  robots: { x: 580, w: 170 },
};
const ROW_H = 46;
const rowY = (i: number) => 50 + i * 64; // 50, 114, 178, 242

const CORE = { x: COL.core.x, y: 50, w: COL.core.w, h: 300 };

const NODES: DiagramNode[] = [
  { id: 'lcp', column: 'interfaces', ...COL.interfaces, y: rowY(0), h: ROW_H },
  { id: 'cli', column: 'interfaces', ...COL.interfaces, y: rowY(1), h: ROW_H },
  { id: 'huri', column: 'interfaces', ...COL.interfaces, y: rowY(2), h: ROW_H },
  { id: 'custom', column: 'interfaces', ...COL.interfaces, y: rowY(3), h: ROW_H, ghost: true },

  { id: 'control', column: 'core', x: CORE.x + 16, w: CORE.w - 32, y: 112, h: 38, inner: true },
  { id: 'backends', column: 'core', x: CORE.x + 16, w: CORE.w - 32, y: 160, h: 38, inner: true },
  { id: 'addons', column: 'core', x: CORE.x + 16, w: CORE.w - 32, y: 208, h: 38, inner: true },

  { id: 'so101', column: 'robots', ...COL.robots, y: rowY(1) - 32, h: ROW_H },
  { id: 'inmoov', column: 'robots', ...COL.robots, y: rowY(2) - 32, h: ROW_H },
  { id: 'more', column: 'robots', ...COL.robots, y: rowY(3) - 32, h: ROW_H, ghost: true },
];

const centerY = (n: DiagramNode) => n.y + n.h / 2;
const byId = (id: NodeId) => NODES.find((n) => n.id === id)!;

// Every interface plugs into the core; the core drives every robot.
const EDGES = NODES.filter((n) => n.column !== 'core').map((n) => {
  const y = centerY(n);
  return n.column === 'interfaces'
    ? { node: n.id, ghost: n.ghost, d: `M ${n.x + n.w} ${y} L ${CORE.x} ${y}` }
    : { node: n.id, ghost: n.ghost, d: `M ${CORE.x + CORE.w} ${y} L ${n.x} ${y}` };
});

// Text sizes in SVG units (the whole drawing scales with its container)
const TEXT = { label: 11, small: 12, inner: 12, node: 11, title: 16 };

const isCorePart = (id: NodeId) => id === 'core' || byId(id as Exclude<NodeId, 'core'>)?.column === 'core';

/**
 * Interactive architecture diagram of the Lucy stack: square hairline boxes, the selected block
 * is inverted. Selecting is instant (no animation).
 */
const LucyDiagram: React.FC = () => {
  const { t } = useTranslation('home');
  const [active, setActive] = useState<NodeId>('core');

  const select = (id: NodeId) => ({
    onMouseEnter: () => setActive(id),
    onFocus: () => setActive(id),
    onClick: () => setActive(id),
  });
  const edgeLit = (node: NodeId) => node === active || isCorePart(active);
  const title = (id: NodeId) => t(`lucy.diagram.nodes.${id}.title`);

  const groups: Array<{ column: Column; ids: NodeId[] }> = [
    { column: 'interfaces', ids: ['lcp', 'cli', 'huri', 'custom'] },
    { column: 'core', ids: ['core', 'control', 'backends', 'addons'] },
    { column: 'robots', ids: ['so101', 'inmoov', 'more'] },
  ];

  const coreOn = active === 'core';

  return (
    <figure className="diagram box" aria-label={t('lucy.diagram.label')}>
      {/* Desktop / tablet: SVG diagram */}
      <svg viewBox="0 0 760 370" className="diagram__svg" role="presentation">
        {(['interfaces', 'core', 'robots'] as Column[]).map((column) => (
          <text key={column} x={COL[column].x} y={24} style={{ fill: c.textMuted }} fontFamily={fonts.display} fontSize={TEXT.label}>
            {mm(t(`lucy.diagram.columns.${column}`))}
          </text>
        ))}

        {EDGES.map((edge) => (
          <path
            key={edge.node}
            d={edge.d}
            style={{ stroke: edgeLit(edge.node) ? c.text : c.lineStrong }}
            strokeDasharray={edge.ghost ? '3 4' : undefined}
            fill="none"
            strokeWidth={1}
          />
        ))}

        {/* Core block */}
        <g className="diagram__node" tabIndex={0} role="button" aria-pressed={coreOn} aria-label={title('core')} {...select('core')}>
          <rect
            x={CORE.x} y={CORE.y} width={CORE.w} height={CORE.h}
            style={{ fill: coreOn ? c.text : c.bg, stroke: isCorePart(active) ? c.text : c.lineStrong }}
            strokeWidth={1}
          />
          <text x={CORE.x + 16} y={CORE.y + 30} style={{ fill: coreOn ? c.bg : c.text }} fontFamily={fonts.display} fontSize={TEXT.title}>
            {mm(title('core'))}
          </text>
          <text x={CORE.x + 16} y={CORE.y + 50} style={{ fill: coreOn ? c.bg : c.textMuted }} fontFamily={fonts.body} fontSize={TEXT.small}>
            ROS 2, C++, Rust, Python
          </text>
          <text x={CORE.x + 16} y={CORE.y + 256} style={{ fill: coreOn ? c.bg : c.textMuted }} fontFamily={fonts.body} fontSize={TEXT.small}>
            {t('lucy.diagram.install')}
          </text>
          <text x={CORE.x + 16} y={CORE.y + 276} style={{ fill: coreOn ? c.bg : c.textMuted }} fontFamily={fonts.body} fontSize={TEXT.small}>
            Linux, macOS, Windows
          </text>
        </g>

        {NODES.map((node) => {
          const selected = node.id === active;
          return (
            <g
              key={node.id}
              className="diagram__node"
              tabIndex={0}
              role="button"
              aria-pressed={selected}
              aria-label={title(node.id)}
              {...select(node.id)}
            >
              <rect
                x={node.x} y={node.y} width={node.w} height={node.h}
                style={{
                  fill: selected ? c.text : c.bg,
                  stroke: selected ? c.text : node.ghost ? c.lineStrong : c.text,
                }}
                strokeDasharray={node.ghost ? '4 4' : undefined}
                strokeWidth={1}
              />
              <text
                x={node.x + node.w / 2}
                y={centerY(node)}
                textAnchor="middle"
                dominantBaseline="central"
                style={{ fill: selected ? c.bg : node.ghost ? c.textMuted : c.text }}
                fontFamily={node.inner ? fonts.body : fonts.display}
                fontSize={node.inner ? TEXT.inner : TEXT.node}
              >
                {node.inner ? title(node.id) : mm(title(node.id))}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Mobile: same nodes as a stacked list */}
      <div className="diagram__stack">
        {groups.map((group, gi) => (
          <div key={group.column} className="diagram__group">
            <span className="diagram__group-label dlabel">{mm(t(`lucy.diagram.columns.${group.column}`))}</span>
            <div className="diagram__chips">
              {group.ids.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active === id}
                  className={`diagram__chip ${active === id ? 'is-active' : ''} ${id === 'custom' || id === 'more' ? 'is-ghost' : ''}`}
                  onClick={() => setActive(id)}
                >
                  {title(id)}
                </button>
              ))}
            </div>
            {gi < groups.length - 1 && <span className="diagram__connector" aria-hidden="true" />}
          </div>
        ))}
      </div>

      <figcaption className="diagram__caption" aria-live="polite">
        <strong className="d">{mm(title(active))}</strong>
        <p className="muted">{t(`lucy.diagram.nodes.${active}.description`)}</p>
        <p className="diagram__hint">{t('lucy.diagram.hint')}</p>
      </figcaption>
    </figure>
  );
};

export default LucyDiagram;
