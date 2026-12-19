'use client';

import Link from 'next/link';
import useCursorPreview from '@/hooks/useCursorPreview';
import CursorPreview from './CursorPreview';

// one row: name | detail | code. every row previews on hover; case studies also link out
function IndexRow({ row, index, onEnter }) {
  const cells = (
    <>
      <span className="font-semibold">{row.title}</span>
      <span className="col-span-2 row-start-2 text-mute md:col-span-1 md:row-start-auto md:text-center">
        {row.detail}
      </span>
      <span className="col-start-2 row-start-1 text-right font-semibold md:col-start-auto md:row-start-auto">
        {row.code}
      </span>
    </>
  );
  function enterHandler(event) {
    onEnter(row.key, event);
  }
  const rowClass =
    'row grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 md:grid-cols-[1.1fr_1.6fr_auto]';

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
      <ul aria-label="Projects" {...listHandlers}>
        {rows.map((row, i) => {
          return <IndexRow key={row.key} row={row} index={i} onEnter={rowEnterHandler} />;
        })}
      </ul>
      <CursorPreview rows={rows} activeKey={activeKey} previewRef={previewRef} />
    </>
  );
}

export default ProjectIndex;
