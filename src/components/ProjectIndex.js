'use client';

import Link from 'next/link';
import useCursorPreview from '@/hooks/useCursorPreview';
import CursorPreview from './CursorPreview';

// one row: name | detail | code. case studies link out and get a hover preview
function IndexRow({ row, index, onEnter, onClear }) {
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
  const rowClass =
    'row grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 md:grid-cols-[1.1fr_1.6fr_auto]';

  return (
    <li className="appear" style={{ '--i': index }}>
      {row.href ? (
        <Link
          href={row.href}
          className={rowClass}
          onPointerEnter={(event) => onEnter(row.key, event)}
        >
          {cells}
        </Link>
      ) : (
        // no case study yet: plain row, and it hides any open preview
        <div className={rowClass} onPointerEnter={onClear}>
          {cells}
        </div>
      )}
    </li>
  );
}

function ProjectIndex({ rows }) {
  const { activeKey, previewRef, rowEnterHandler, clearHandler, listHandlers } = useCursorPreview();
  const previewRows = rows.filter((row) => row.preview);

  return (
    <>
      <ul aria-label="Projects" {...listHandlers}>
        {rows.map((row, i) => {
          return (
            <IndexRow
              key={row.key}
              row={row}
              index={i}
              onEnter={rowEnterHandler}
              onClear={clearHandler}
            />
          );
        })}
      </ul>
      <CursorPreview rows={previewRows} activeKey={activeKey} previewRef={previewRef} />
    </>
  );
}

export default ProjectIndex;
