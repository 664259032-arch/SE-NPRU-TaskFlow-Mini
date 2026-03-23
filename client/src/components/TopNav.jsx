const TopNav = () => {
  return (
    <div className="top-nav">
      <div className="nav-breadcrumbs">
        Tasks &gt; <strong>Today</strong>
      </div>
      <div className="nav-links">
        <span className="active">Pricing</span>
        <span>About</span>
        <span>Language</span>
        <span>Conditions</span>
      </div>
    </div>
  );
};

export default TopNav;
