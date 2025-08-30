function Topbar({ onMenuClick }) {
  return (
    <div className="navbar bg-base-200 lg:hidden">
      <div className="flex-none">
        <button className="btn btn-square btn-ghost" onClick={onMenuClick}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round"
              strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl">Abadan</a>
      </div>
    </div>
  );
}

export default Topbar;
