import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import '../css/Navbar.css';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const { t, switchLanguage } = useLanguage();
  const [fontSize, setFontSize] = useState(1);

  const increaseFont = () => {
    const newSize = Math.min(fontSize + 0.1, 1.5);
    setFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize * 100}%`;
  };

  const decreaseFont = () => {
    const newSize = Math.max(fontSize - 0.1, 0.8);
    setFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize * 100}%`;
  };

  return (
    <>
      {/* ===== TOP STRIP ===== */}
      <div className="top-strip">
        <marquee width="90%" direction="left" height="30px" scrollamount="10">
          <span>Hurry Up!!! Admission is going on.</span>
          <span> | New session starts from 2026 | </span>
          <span className="blink">Register Now!</span>
        </marquee>

        <div className="strip-controls">
          <button onClick={decreaseFont} className="accessibility-btn">A-</button>
          <button onClick={increaseFont} className="accessibility-btn">A+</button>
          <button onClick={switchLanguage} className="language-btn">
            {t('language')}
          </button>
        </div>
      </div>

      {/* ===== HEADER ===== */}
      <header className="main-header">
        <div className="header-left">
          <Link to="/" className="brand-link">
            <img src="/Shiksha.png" alt="Shiksha Logo" className="logo" />
            <div className="title">
              <h1>ShikshaCom</h1>
              <p>Empowerment Through Education</p>
            </div>
          </Link>
        </div>

        <div className="header-right">
          <a href="https://www.facebook.com" className="social-icon"><FaFacebookF /></a>
          <a href="https://www.instagram.com" className="social-icon"><FaInstagram /></a>
          <a href="https://www.youtube.com" className="social-icon"><FaYoutube /></a>
        </div>
      </header>

      {/* ===== NAVBAR (PC STYLE ALWAYS) ===== */}
            {/* Navigation Bar */}
      <nav className="navbar">
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="/">{t('home')}</a>
          </li>
          <li className="nav-item dropdown">
            <Link to="/about">{t('about')}</Link>
            <ul className="dropdown-menu">
              <li><Link to="/vision">{t('vision')}</Link></li>
              <li><Link to="/mission">{t('mission')}</Link></li>
              <li><Link to="/values">{t('values')}</Link></li>
              <li><Link to="/why-shiksha">{t('whyShiksha')}</Link></li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <a href="/upcoming">{t('registration')}</a>
            <ul className="dropdown-menu">
              <li><a href="/upcoming">{t('students')}</a></li>
              <li><a href="/upcoming">{t('teachers')}</a></li>
              <li><a href="/upcoming">{t('experts')}</a></li>
            </ul>
          </li>

          {/*<li className="nav-item dropdown">
            <a href="/courses">{t('services')}</a>
            <ul className="dropdown-menu">
              <li><a href="/courses">{t('online')}</a></li>
              <li><span className="locked-link">{t('classroom')} <span className="lock-icon">🔒</span></span></li>
              <li><span className="locked-link">{t('softwareDev')} <span className="lock-icon">🔒</span></span></li>
            </ul>
            </li> */}
          
          <li className="nav-item dropdown">
            <a href="/courses">{t('services')}</a>
            <ul className="dropdown-menu">
              <li><a href="/courses">{t('online')}</a></li>
              <li><a href="/upcoming">{t('classroom')}</a></li>
              <li><a href="/upcoming">{t('softwareDev')}</a></li>
            </ul>
          </li> 

          {/*<li className="nav-item dropdown">
            <a href="#genral-studies">{t('generalStudies')}</a>
            <ul className="dropdown-menu">
              <li><a href="/current-affairs">{t('currentAffairs')}</a></li>
            </ul>
          </li>*/}
          
          <li className="nav-item">
            <Link to="/general-studies">{t('generalStudies')}</Link>
          </li>

          {/*<li className="nav-item dropdown">
            <a href="#councelling">{t('counselling')}</a>
             <ul className="dropdown-menu">
              <li><a href="#career">Career Councelling</a></li>
              <li><a href="#admission-in-india">Admission in India</a></li>
              <li><a href="#admission-in-abroad">Admission in Abroad</a></li>
            </ul>
          </li>*/}
          <li className="nav-item dropdown">
            <a href="/counselling">{t('Counselling')}</a>
             <ul className="dropdown-menu">
              <li><a href="/counselling">{t('Career')}</a></li>
              <li><a href="/counselling">{t('Admission in India')}</a></li>
              <li><a href="/counselling">{t('Admission in Abroad')}</a></li>
            </ul>
          </li>
          <li className="nav-item">
            <a href="/forum">{t('forum')}</a>
          </li>
          <li className="nav-item">
            <Link to="/insight">{t('insight')}</Link>
          </li>
          {/*} <li className="nav-item dropdown">
            <a href="#training">{t('training')}</a>
             <ul className="dropdown-menu">
              <li><a href="#industrial">Industrial</a></li>
              <li><a href="#specialized">Specialized</a></li>
            </ul>
          </li> */}
          <li className="nav-item dropdown">
            <a href="/training">{t('training')}</a>
            <ul className="dropdown-menu">
              <li><a href="/training">{t('industrial')}</a></li>
              <li><a href="/training">{t('specialized')}</a></li>
            </ul>
          </li>
          <li className="nav-item">
            <a href="/placements">{t('placements')}</a>
          </li>          
          <li className="nav-item">
            <a href="/contact">{t('contact')}</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;