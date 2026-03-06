import { Link } from "react-router-dom";

import "./Navbar.scss";

function Navbar() {
  return (
    <nav>
      <div className="leftSide">
        <div className="logo">
          <Link to="/">
            <span>
              <h1>E</h1>lysian <h1>E</h1>states
            </span>
          </Link>
        </div>
        <Link to="/">Home</Link>
        <Link to="#">About</Link>
        <Link to="#">Agent</Link>
      </div>
      <div className="rightSide">
        <Link to="#">Contact</Link>
        <div className="signIn">
          <Link to="#">
            <h1>S</h1>ign In
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
