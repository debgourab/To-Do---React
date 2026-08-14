import { CheckSquare } from "lucide-react";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" onClick={(event) => event.preventDefault()}>
          <div className="brand-icon">
            <CheckSquare size={21} />
          </div>
          <span>TaskFlow</span>
        </a>

        <div className="header-badge">
          React Assignment
        </div>
      </div>
    </header>
  );
}

export default Header;