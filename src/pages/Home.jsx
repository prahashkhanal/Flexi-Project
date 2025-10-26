import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faTrophy, faFlagCheckered } from '@fortawesome/free-solid-svg-icons'; // Keeping faFlagCheckered for now, can remove if not used

// --- Placeholder Images ---
// Make sure these paths are correct and the files exist in src/assets
import HeroImage from '../assets/f1-hero-placeholder.gif'; // Your specified GIF
import ArticleImage1 from '../assets/f1-article-placeholder-1.png'; // Your specified PNG
import ArticleImage2 from '../assets/f1-article-placeholder-2.jpg';
import ArticleImage3 from '../assets/f1-article-placeholder-3.jpg';
// Keeping other placeholder images for the remaining dummy articles
import ArticleImage4 from '../assets/f1-article-placeholder-4.jpg';
import ArticleImage5 from '../assets/f1-article-placeholder-5.jpg';
import ArticleImage6 from '../assets/f1-article-placeholder-6.jpg';

// Dummy data for articles - updated with your titles
const dummyArticles = [
    {
        id: 1,
        category: 'Highlight',
        title: 'Lewis Hamilton\'s Historic 7th Title Win Celebration',
        description: 'Relive the iconic moment Lewis Hamilton secured his seventh Formula 1 World Championship in a thrilling season finale.',
        image: HeroImage, // Using your GIF here
        link: 'https://www.hindustantimes.com/other-sports/lewis-hamilton-lets-tears-flow-as-he-clinches-record-7th-f1-title/story-S8zZyeM5iJvigDW1bkJCDM.html',
        isExternal: true, // Mark as external link
    },
    {
        id: 2,
        category: 'Championship',
        title: 'McLaren Claims 2025 Constructors\' Championship',
        description: 'McLaren seals the 2025 Constructors\' title with an outstanding performance, marking a new era of dominance.',
        image: ArticleImage1, // Using your PNG here
        link: 'https://www.mclaren.com/racing/heritage/formula-1/2025-championship/',
        isExternal: true, // Mark as external link
    },
    {
        id: 3,
        category: 'Race Report',
        title: 'Oscar Piastri Leads from Start to Finish at the Grand Prix',
        description: 'Young gun Oscar Piastri delivers a flawless performance, leading every lap to claim a dominant Grand Prix victory.',
        image: ArticleImage2,
        link: 'https://www.skysports.com/f1/news/12433/13406870/lando-norris-vs-oscar-piastri-how-2025-f1-world-championship-title-battle-between-mclaren-duo-developed-into-a-thriller',
        isExternal: true, // Mark as external link
    },
    {
        id: 4,
        category: 'Technical Analysis',
        title: 'F1 2026 Car: Every You Need to Know',
        description: 'An in-depth look at the radical new regulations and design concepts shaping the Formula 1 cars for the 2026 season. Link to video.',
        image: ArticleImage3,
        link: 'https://www.youtube.com/watch?v=ALBnumrFjyA', // Direct link to video
        isExternal: true, // Mark as external link
    },
    // Retaining other dummy articles to fill the grid
    {
        id: 5,
        category: 'Strategy',
        title: 'Red Bull\'s Mid-Season Turnaround: A Masterclass in Strategy',
        description: 'How Red Bull orchestrated a stunning mid-season comeback to challenge for the championship title.',
        image: ArticleImage4,
        link: 'https://nicky-sarah-mohan.medium.com/engineering-victory-red-bull-racings-strategic-ecosystem-eb571b0d0542',
        isExternal: true, // Mark as external link
    },
    {
        id: 6,
        category: 'Driver Focus',
        title: 'The Unseen Dedication: A Day in the Life of an F1 Driver',
        description: 'Go behind the scenes and discover the intense training, media duties, and relentless pursuit of perfection.',
        image: ArticleImage5,
        link: 'https://www.youtube.com/watch?v=BCV5OhMdHSM',
        isExternal: true, // Mark as external link
    },
    {
        id: 7,
        category: 'Circuits',
        title: 'Beyond the Track: The Story of Suzuka Circuit',
        description: 'Explore the history and unique challenges of one of Formula 1\'s most beloved and demanding circuits.',
        image: ArticleImage6,
        link: 'https://www.hotcars.com/hidden-details-suzuka-circuit/',
        isExternal: true, // Mark as external link
    },
];

const Home = () => {
    const [driverStandings, setDriverStandings] = useState([]);
    const [constructorStandings, setConstructorStandings] = useState([]); // New state for constructors
    const [loadingStandings, setLoadingStandings] = useState(true);
    const [standingsError, setStandingsError] = useState(null);

    useEffect(() => {
        const fetchStandings = async () => {
            setLoadingStandings(true);
            setStandingsError(null);

            const driverStandingsApiUrl = 'https://api.jolpi.ca/ergast/f1/current/driverStandings.json';
            const constructorStandingsApiUrl = 'https://api.jolpi.ca/ergast/f1/current/constructorStandings.json';

            try {
                // Fetch Driver Standings
                const driverResponse = await fetch(driverStandingsApiUrl);
                if (!driverResponse.ok) throw new Error("Failed to fetch driver standings.");
                const driverData = await driverResponse.json();
                const drivers = driverData.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
                setDriverStandings(drivers.slice(0, 3)); // Get top 3 drivers

                // Fetch Constructor Standings
                const constructorResponse = await fetch(constructorStandingsApiUrl);
                if (!constructorResponse.ok) throw new Error("Failed to fetch constructor standings.");
                const constructorData = await constructorResponse.json();
                const constructors = constructorData.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || [];
                setConstructorStandings(constructors.slice(0, 3)); // Get top 3 constructors

            } catch (e) {
                console.error("Error fetching standings:", e);
                setStandingsError("Could not load standings.");
            } finally {
                setLoadingStandings(false);
            }
        };

        fetchStandings();
    }, []);


    // Helper to render Link or 'a' tag based on isExternal property
    const ArticleLink = ({ to, isExternal, children }) => {
        if (isExternal) {
            return (
                <a href={to} target="_blank" rel="noopener noreferrer">
                    {children}
                </a>
            );
        }
        return (
            <Link to={to}>
                {children}
            </Link>
        );
    };

    return (
        <main>
            <div className="rn365-page-wrapper">
                {/* Welcome banner */}
                <section className="rn365-welcome-banner">
                    <div className="welcome-inner">
                        <h1 className="welcome-title">Feel the Speed — Your F1 Hub</h1>
                        <p className="welcome-sub">Live schedules, results, news and stats — all in one place. Stay ahead of the pack.</p>
                        <Link to="/fixtures" className="welcome-cta">Next race &nbsp;→</Link>
                    </div>
                </section>

                {/* Hero Article Section */}
                <section className="rn365-hero-article">
                    <ArticleLink to={dummyArticles[0].link} isExternal={dummyArticles[0].isExternal}>
                        <img src={dummyArticles[0].image} alt={dummyArticles[0].title} className="rn365-hero-image" />
                        <div className="rn365-hero-content">
                            <span className="rn365-category">{dummyArticles[0].category}</span>
                            <h2>{dummyArticles[0].title}</h2>
                            <p>{dummyArticles[0].description}</p>
                            <span className="rn365-read-more">
                                Read More <FontAwesomeIcon icon={faArrowRight} />
                            </span>
                        </div>
                    </ArticleLink>
                </section>

                {/* Featured Sections: Driver Standings & Constructor Standings */}
                <section className="rn365-featured-sections-grid">
                    {/* Driver Standings Card */}
                    <div className="rn365-card standings-card">
                        <h3 className="card-title"><FontAwesomeIcon icon={faTrophy} /> Top 3 Driver Standings</h3>
                        {loadingStandings ? (
                            <p className="loading-message">Loading driver standings...</p>
                        ) : standingsError ? (
                            <p className="error-message">{standingsError}</p>
                        ) : (
                            <ul className="standings-list">
                                {driverStandings.map((driver) => (
                                    <li key={driver.Driver.driverId} className="standings-item">
                                        <span className="position">{driver.position}.</span>
                                        <span className="driver-name">{driver.Driver.givenName} {driver.Driver.familyName}</span>
                                        <span className="points">{driver.points} PTS</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <Link to="/standings" className="view-more-link">
                            View Full Standings <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                    </div>

                    {/* Constructor Standings Card */}
                    <div className="rn365-card standings-card"> {/* Reusing standings-card for consistent styling */}
                        <h3 className="card-title"><FontAwesomeIcon icon={faFlagCheckered} /> Top 3 Constructor Standings</h3>
                        {loadingStandings ? (
                            <p className="loading-message">Loading constructor standings...</p>
                        ) : standingsError ? (
                            <p className="error-message">{standingsError}</p>
                        ) : (
                            <ul className="standings-list">
                                {constructorStandings.map((constructorItem) => (
                                    <li key={constructorItem.Constructor.constructorId} className="standings-item">
                                        <span className="position">{constructorItem.position}.</span>
                                        <span className="driver-name">{constructorItem.Constructor.name}</span>
                                        <span className="points">{constructorItem.points} PTS</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <Link to="/standings" className="view-more-link">
                            View Full Standings <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                    </div>
                </section>

                {/* Latest News Section */}
                <section className="section-card">
                    <h2 className="section-title">Latest News</h2>
                    <div className="rn365-articles-grid">
                        {dummyArticles.slice(1).map((article) => ( // Skip hero article, map the rest
                            <div className="rn365-article-card" key={article.id}>
                                <ArticleLink to={article.link} isExternal={article.isExternal}>
                                    <div className="rn365-article-image-container">
                                        <img src={article.image} alt={article.title} className="rn365-article-image" />
                                    </div>
                                    <div className="rn365-article-content">
                                        <span className="rn365-category">{article.category}</span>
                                        <h3>{article.title}</h3>
                                        <p className="rn365-article-description">{article.description}</p>
                                        <span className="rn365-read-more">
                                            Read More <FontAwesomeIcon icon={faArrowRight} />
                                        </span>
                                    </div>
                                </ArticleLink>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Home;