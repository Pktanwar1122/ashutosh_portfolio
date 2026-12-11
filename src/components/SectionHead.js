// section label row with a divider that draws in from the left
function SectionHead({ title, aside, className = 'mb-8', children }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute inset-x-0 top-0 h-px origin-left bg-line" data-reveal="line" />
      <div className="grid-12 label pt-4">
        <h2 className="col-span-6 md:col-span-3">{title}</h2>
        {aside && <p className="col-span-6 text-right md:col-span-3 md:col-start-10">{aside}</p>}
        {children}
      </div>
    </div>
  );
}

export default SectionHead;
