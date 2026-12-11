// templates remount on every navigation, so the page-in animation replays per route
function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}

export default Template;
