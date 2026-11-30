
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  Award,
  UserRound,
  GraduationCap
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <GraduationCap size={27} />
        <h4>LearnSphere</h4>
      </div>

      <p className="menu-heading">MENU</p>

      <nav className="sidebar-menu">

        <NavLink to="/" end>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/courses">
          <BookOpen size={19} />
          <span>My Courses</span>
        </NavLink>

        <NavLink to="/assessments">
          <ClipboardCheck size={19} />
          <span>Assessments</span>
        </NavLink>

        <NavLink to="/results">
          <Award size={19} />
          <span>Results</span>
        </NavLink>

        <NavLink to="/profile">
          <UserRound size={19} />
          <span>My Profile</span>
        </NavLink>

      </nav>

      <div className="sidebar-footer">
        <p>LearnSphere</p>
        <small>Learning made simple.</small>
      </div>

    </aside>
  );
}

export default Sidebar;
