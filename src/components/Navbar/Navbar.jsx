import './Navbar.css';
import user from '../../assets/user.png';
import { FaBell } from 'react-icons/fa';
import { Link } from 'react-scroll'; // import Link

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-user">
        <img src={user} alt="User profile" />
        <h3>Ebaly</h3>
      </div>

      <div className="nav-list">
        <Link to="home" smooth={true} duration={500}><span>Home</span></Link>
        <Link to="about" smooth={true} duration={500}>About</Link>
        <Link to="skills" smooth={true} duration={500}>Skills</Link>
        <Link to="projects" smooth={true} duration={500}>Projects</Link>
        <Link to="contact" smooth={true} duration={500}>Contact</Link>
      </div>

      <div className="nav-notice">
        <FaBell />
      </div>
    </nav>
  );
}

export default Navbar;
