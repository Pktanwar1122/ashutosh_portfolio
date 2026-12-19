'use client';

import Link from 'next/link';
import useCursorPreview from '@/hooks/useCursorPreview';
import CursorPreview from './CursorPreview';

// one row: code | name | detail. every row previews on hover; case studies also link out
function IndexRow({ row, index, onEnter }) {
  function enterHandler(event) {
    onEnter(row.key, event);
  }

  const cells = (
    <>
      <span className="label text-mute">{row.code}</span>
      <span className="font-serif text-[clamp(24px,2.4vw,32px)] leading-tight transition-[color,translate] duration-500 ease-(--ease-out-expo) group-hover:translate-x-2 group-hover:text-accent">
        {row.title}
      </span>
      <span className="label col-start-2 text-mute md:col-start-auto md:text-right">
        {row.detail}
      </span>
    </>
  );
  const rowClass =
    'group row grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-4 md:grid-cols-[4.5rem_1fr_auto]';

  return (
    <li className="appear" style={{ '--i': index }}>
      {row.href ? (
        <Link href={row.href} className={rowClass} onPointerEnter={enterHandler}>
          {cells}
        </Link>
      ) : (
        <div className={rowClass} onPointerEnter={enterHandler}>
          {cells}
        </div>
      )}
    </li>
  );
}

function ProjectIndex({ rows }) {
  const { activeKey, previewRef, rowEnterHandler, listHandlers } = useCursorPreview();

  return (
    <>
      <ul aria-label="Projects" className="border-t border-line" {...listHandlers}>
        {rows.map((row, i) => {
          return <IndexRow key={row.key} row={row} index={i} onEnter={rowEnterHandler} />;
        })}
      </ul>
      <CursorPreview rows={rows} activeKey={activeKey} previewRef={previewRef} />
    </>
  );
}

export default ProjectIndex;
