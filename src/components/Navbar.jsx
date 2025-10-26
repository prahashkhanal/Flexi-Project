// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faChevronRight, faArrowUpRightFromSquare, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faTwitter, faYoutube, faFacebook } from '@fortawesome/free-brands-svg-icons';

import FuriousOneLogo from '../assets/furiousone_logo.png';
import FiaLogo from '../assets/fia.png';
import { useAuth } from '../context/authCore';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [nextRace, setNextRace] = useState(null);
    const [loadingNextRace, setLoadingNextRace] = useState(true);
    const [nextRaceError, setNextRaceError] = useState(null);
    // header is static now - no scroll hide behavior

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleNavLinkClick = () => {
        if (isMenuOpen) {
            setIsMenuOpen(false); // Close sidebar on navigation
        }
    };

    // previously had scroll listeners; header is intentionally static now

    // keep effect for menu open only if needed (placeholder)

    // Fetch next race on mount
    useEffect(() => {
        const fetchNextRace = async () => {
            const scheduleApiUrl = 'https://api.jolpi.ca/ergast/f1/current/next.json';
            try {
                setLoadingNextRace(true);
                const response = await fetch(scheduleApiUrl);
                if (!response.ok) {
                    throw new Error("Failed to fetch next race data.");
                }
                const data = await response.json();
                const races = data.MRData.RaceTable.Races;
                if (races && races.length > 0) {
                    setNextRace(races[0]);
                } else {
                    setNextRace(null);
                }
            } catch (e) {
                console.error("Error fetching next race:", e);
                setNextRaceError("Could not load next race.");
            } finally {
                setLoadingNextRace(false);
            }
        };
        fetchNextRace();
    }, []);

    const formatRaceDate = (race) => {
        if (!race || !race.date) return 'Date TBD';
        try {
            const [year, month, day] = race.date.split('-').map(Number);
            const dateObj = new Date(year, month - 1, day);
            return dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            }).toUpperCase();
        } catch (e) {
            console.error("Error formatting race date:", e);
            return 'Date TBD';
        }
    };

    const primaryNavLinks = [
        { path: "/drivers", label: "Drivers" },
        { path: "/constructors", label: "Constructors" },
        { path: "/circuits", label: "Circuits" },
        { path: "/fixtures", label: "Fixtures" },
        { path: "/standings", label: "Standings" },
        { path: "/records", label: "Records" },
        { path: "/predict", label: "Predict" },
        { path: "/about", label: "About" },
    ];

    const auth = useAuth();

    const handleLogout = () => {
        try {
            if (auth && auth.logout) auth.logout();
        } catch (e) {
            console.error('Logout failed', e);
        }
    };

    return (
        <header className={`rn365-header ${isMenuOpen ? 'menu-open' : ''}`}>
            {/* 1. Top Bar - center links, FIA left, socials/auth right */}
            <div className="rn365-top-bar">
                <div className="rn365-top-bar-left">
                    <Link to="/" className="fia-logo-link">
                        <img src={FiaLogo} alt="FIA Logo" className="fia-logo" />
                    </Link>
                </div>

                {/* center links removed per request - keep top bar minimal */}

                <div className="rn365-top-bar-right">
                    <div className="rn365-social-links">
                        <a href="https://www.instagram.com/f1" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a href="https://www.twitter.com/f1" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faTwitter} />
                        </a>
                        <a href="https://www.youtube.com/formula1" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faYoutube} />
                        </a>
                        <a href="https://www.facebook.com/formula1" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faFacebook} />
                        </a>
                    </div>
                    <div className="topbar-auth-buttons">
                        {!auth?.user ? (
                            <>
                                <Link to="/login" className="topbar-auth-link">Login</Link>
                                <Link to="/signup" className="topbar-auth-cta">Sign up</Link>
                            </>
                        ) : (
                            <button className="topbar-auth-link" onClick={handleLogout}>Logout</button>
                        )}
                    </div>
                </div>
            </div>

            {/* 2. Main Header Row - Logo, Next Race Info, and Menu Toggle */}
            <div className="rn365-main-header-row">
                <div className="rn365-logo-container"> {/* Renamed to avoid confusion with search */}
                    <Link to="/" className="rn365-logo-link">
                        <img src={FuriousOneLogo} alt="Furious One Logo" className="rn365-logo" />
                    </Link>
                </div>

                {/* Next Race Info */}
                <div className="rn365-next-race-info">
                    {loadingNextRace ? (
                        <span className="info-placeholder">Loading...</span>
                    ) : nextRaceError ? (
                        <span className="info-error">{nextRaceError}</span>
                    ) : nextRace ? (
                        <Link to={`/races/${nextRace.season}/${nextRace.round}`} className="rn365-next-race-link">
                            <span className="rn365-next-race-label">NEXT RACE</span>
                            <span className="rn365-next-race-details">
                                <span className="rn365-race-name">{nextRace.raceName.replace('Grand Prix', 'GP').toUpperCase()}</span>
                                <span className="rn365-race-date">{formatRaceDate(nextRace)}</span>
                            </span>
                            <FontAwesomeIcon icon={faChevronRight} className="rn365-race-arrow" />
                        </Link>
                    ) : (
                        <span className="info-placeholder">No upcoming races.</span>
                    )}
                </div>

                {/* Hamburger Menu Button */}
                <button className="menu-toggle-button" onClick={toggleMenu}>
                    <div className="menu-icon-line"></div>
                    <div className="menu-icon-line"></div>
                    <div className="menu-icon-line"></div>
                </button>
            </div>

            {/* 3. Primary Navigation - Main Links (Desktop Only) */}
            <nav className="rn365-primary-nav">
                <div className="rn365-nav-links-container">
                    <ul className="rn365-nav-list">
                        {primaryNavLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink to={link.path} className={({ isActive }) => isActive ? "rn365-nav-link active" : "rn365-nav-link"}>
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* --- Off-Canvas / Sidebar Menu --- */}
            <div className={`sidebar-menu ${isMenuOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-auth-actions">
                        {!auth?.user ? (
                            <div className="sidebar-auth-buttons">
                                <Link to="/login" className="sidebar-auth-link" onClick={handleNavLinkClick}><FontAwesomeIcon icon={faSignInAlt} /> Sign In</Link>
                                <Link to="/signup" className="sidebar-auth-link" onClick={handleNavLinkClick}>Register</Link>
                            </div>
                        ) : (
                            <div className="sidebar-auth-logged">
                                <span className="sidebar-username">{auth.user.displayName || auth.user.email}</span>
                                <button className="sidebar-logout" onClick={() => { handleLogout(); toggleMenu(); }}>Logout</button>
                            </div>
                        )}
                    </div>
                    <button className="sidebar-close-button" onClick={toggleMenu}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                </div>
                
                <div className="sidebar-content">
                    {/* Internal Navigation - Matches primaryNavLinks */}
                    <ul className="sidebar-links-internal">
                        {primaryNavLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink to={link.path} onClick={handleNavLinkClick} className="sidebar-nav-link">
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* F1.COM External Links */}
                    <ul className="sidebar-links-external">
                        <li className="sidebar-external-title">F1 MEMBER'S AREA</li>
                        <li><a href="https://www.formula1.com/en/shop.html" target="_blank" rel="noopener noreferrer">STORE <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
                        <li><a href="https://f1tv.formula1.com/" target="_blank" rel="noopener noreferrer">F1 TV <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
                        <li><a href="https://www.fiaformula2.com/" target="_blank" rel="noopener noreferrer">F2™ <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
                        <li><a href="https://www.fiaformula3.com/" target="_blank" rel="noopener noreferrer">F3™ <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
                    </ul>
                </div>
            </div>
            {/* Overlay for Dimming Background */}
            <div className={`sidebar-overlay ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}></div>
        </header>
    );
}

export default Navbar;