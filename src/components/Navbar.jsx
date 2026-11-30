
import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div className="search-box">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search courses, lessons..."
        />
      </div>

      <div className="navbar-right">

        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="user-info">
          <div className="user-avatar">S</div>
          <div>
            <h6>Student</h6>
            <small>Learner</small>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
