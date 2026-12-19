import { Fragment } from 'react';

// splits "& *Culture*" into plain and highlighted parts
function parseLine(line) {
  return line
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) => {
      const highlighted = part.startsWith('*') && part.endsWith('*');
      return { text: highlighted ? part.slice(1, -1) : part, highlighted };
    });
}

// big page headline; each line fades up in turn on load
function Headline({ lines, className = '' }) {
  return (
    <h1 className={`headline ${className}`}>
      {lines.map((line, i) => {
        return (
          <span key={line} className="appear block" style={{ '--i': i }}>
            {parseLine(line).map((part) => {
              return (
                <Fragment key={part.text}>
                  {part.highlighted ? (
                    <mark className="highlight text-fg">{part.text}</mark>
                  ) : (
                    part.text
                  )}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}

export default Headline;
