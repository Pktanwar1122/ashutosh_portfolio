// "works" title on the left, category filter (or any controls) on the right
function WorksHeader({ children }) {
  return (
    <div className="shell mx-auto flex w-full max-w-[1200px] items-start justify-between gap-6 pt-8 pb-14 md:pb-28">
      <h1 className="title">Works</h1>
      {children}
    </div>
  );
}

export default WorksHeader;
