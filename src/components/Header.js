import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2>React Quiz</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </nav>
    </header>
  );
}

export default Header;
