// src/pages/Fixtures.jsx
import React, { useState, useEffect } from 'react';
import FixtureCard from "../components/FixtureCard";
import countryCodeMapping from "../countryCodeMapping";
import findCountryCode from '../utils/countryUtils';

function Fixtures() {
	const [fixtures, setFixtures] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [showFlagDebug, setShowFlagDebug] = useState(false);
	const currentYear = new Date().getFullYear(); // Get current year

	useEffect(() => {
		const apiUrl = `https://api.jolpi.ca/ergast/f1/${currentYear}.json`;

			fetch(apiUrl)
			.then(response => {
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}
				return response.json();
			})
			.then(data => {
				const ergastRaces = data.MRData.RaceTable.Races;

				if (ergastRaces) {
					setFixtures(ergastRaces);
				} else {
					setFixtures([]);
				}
				setLoading(false);
			})
			.catch(err => {
				console.error("Could not fetch the fixtures data:", err);
				setError("Failed to load fixtures data. Please try again later. Check browser console for details.");
				setLoading(false);
			});
	}, [currentYear]);

	return (
		<main className="rn365-page-wrapper">
			<h2 className="section-title">F1 {currentYear} Fixtures</h2>
			<div className="fixtures-grid">
					{loading ? (
					<p className="loading-message">Loading fixtures...</p>
				) : error ? (
					<p className="error-message">{error}</p>
				) : (
						fixtures
							.map((fixture, index) => {
								// Prepare resolved flag info for each fixture so the UI can use it and we can debug easily
								const country = fixture.Circuit?.Location?.country;
								const locality = fixture.Circuit?.Location?.locality;

								const code = findCountryCode(country) || findCountryCode(locality);
								const flagUrl = code ? `https://flagcdn.com/w40/${code.toLowerCase()}.png` : null;
								return {
									fixture,
									index,
									flagUrl,
									country,
									locality,
									computedCode: code,
								};
							})
										.map(({ fixture, index, flagUrl, computedCode }) => (
											<FixtureCard
												key={fixture.round || index}
												round={fixture.round}
												raceName={fixture.raceName}
												circuitName={fixture.Circuit?.circuitName}
												date={fixture.date}
												flagUrl={flagUrl}
												computedCode={computedCode}
												year={currentYear}
											/>
										))
				)}
			</div>

				{/* Debug toggle and panel to inspect country/locality -> flag resolution */}
				<div style={{ marginTop: 16 }}>
					<button onClick={() => setShowFlagDebug(s => !s)} className="debug-toggle">
						{showFlagDebug ? 'Hide' : 'Show'} flag debug
					</button>
					{showFlagDebug && (
						<div className="flag-debug-panel" style={{ marginTop: 8, background: '#f9f9f9', padding: 12, borderRadius: 6 }}>
							<h4>Flag resolution for fixtures</h4>
							<ul>
								{fixtures.map((fixture, i) => {
									const country = fixture.Circuit?.Location?.country || '—';
									const locality = fixture.Circuit?.Location?.locality || '—';
									// Recompute to show same logic as above
									const findCode = (name) => {
										if (!name) return null;
										const trimmed = name.trim();
										if (countryCodeMapping[trimmed]) return countryCodeMapping[trimmed];
										const title = trimmed.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
										if (countryCodeMapping[title]) return countryCodeMapping[title];
										if (countryCodeMapping[trimmed.toUpperCase()]) return countryCodeMapping[trimmed.toUpperCase()];
										return null;
									};
									const code = findCode(fixture.Circuit?.Location?.country) || findCode(fixture.Circuit?.Location?.locality);
									const url = code ? `https://flagcdn.com/w40/${code.toLowerCase()}.png` : null;
									return (
										<li key={i} style={{ marginBottom: 6 }}>
											<strong>{fixture.raceName}</strong> — country: {country}, locality: {locality}, code: {code || 'null'}, url: {url || 'null'}
										</li>
									);
								})}
							</ul>
						</div>
					)}
				</div>
		</main>
	);
}

export default Fixtures;