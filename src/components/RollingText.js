// hover text that rolls up letter by letter (styles in globals.css under .rolling).
// screen readers and search engines get the plain word; the split letters are hidden from them
function RollingText({ children }) {
  const letters = [...children];

  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="rolling" aria-hidden="true">
        {letters.map((letter, i) => {
          return (
            <span key={`${letter}-${i}`} style={{ '--i': i }}>
              {letter}
            </span>
          );
        })}
      </span>
    </>
  );
}

export default RollingText;
