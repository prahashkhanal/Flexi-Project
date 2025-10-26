import React, { useEffect, useState } from 'react';
import './Predict.css';

function Predict() {
  const [drivers, setDrivers] = useState([]);
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [third, setThird] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    // Load drivers from existing page data (simple fetch from the standings endpoint)
    fetch('https://api.jolpi.ca/ergast/f1/current/driverStandings.json')
      .then(r => r.ok ? r.json() : Promise.reject(r))
      .then(data => {
        const list = data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
        const items = list.map(d => `${d.Driver.givenName} ${d.Driver.familyName}`);
        setDrivers(items);
      })
      .catch(() => {
        // Fallback to some known drivers if fetch fails
        setDrivers(['Max Verstappen','Lando Norris','Oscar Piastri','Charles Leclerc','Lewis Hamilton','Fernando Alonso']);
      });

    const stored = JSON.parse(localStorage.getItem('predictions') || '[]');
    setPredictions(stored);
  }, []);

  const [savedMessage, setSavedMessage] = useState('');

  const validate = () => {
    if (!first || !second || !third) {
      setError('Please pick three drivers.');
      return false;
    }
    if (new Set([first, second, third]).size !== 3) {
      setError('Drivers must be unique.');
      return false;
    }
    setError('');
    return true;
  };

  const savePrediction = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!validate()) return;
    const newItem = { id: Date.now(), name: name || 'Anonymous', prediction: [first, second, third], ts: new Date().toISOString() };
    const next = [newItem, ...predictions];
    setPredictions(next);
    localStorage.setItem('predictions', JSON.stringify(next));
    setFirst(''); setSecond(''); setThird(''); setName('');
    setSavedMessage('Prediction saved!');
    setTimeout(()=>setSavedMessage(''),2500);
  };

  const removePrediction = (id) => {
    const next = predictions.filter(p => p.id !== id);
    setPredictions(next);
    localStorage.setItem('predictions', JSON.stringify(next));
  };

  return (
    <main className="predict-page">
      <header className="predict-header">
        <h2>Predict the Podium</h2>
        <p className="muted">Pick your top 3 drivers for the next race. Predictions are saved locally in your browser.</p>
      </header>

      <section className="predict-grid">
        <form className="predict-form" onSubmit={savePrediction} aria-label="Predict the podium">
          <div className="form-row">
            <label htmlFor="predict-name">Nickname (optional)</label>
            <input id="predict-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
          </div>

          <div className="form-row">
            <label htmlFor="first">1st Place</label>
            <select id="first" value={first} onChange={e=>setFirst(e.target.value)}>
              <option value="">-- select --</option>
              {drivers.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="second">2nd Place</label>
            <select id="second" value={second} onChange={e=>setSecond(e.target.value)}>
              <option value="">-- select --</option>
              {drivers.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="third">3rd Place</label>
            <select id="third" value={third} onChange={e=>setThird(e.target.value)}>
              <option value="">-- select --</option>
              {drivers.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}
          {savedMessage && <div className="form-success" role="status">{savedMessage}</div>}

          <div className="form-actions">
            <button type="submit" className="btn-primary">Save Prediction</button>
            <button type="button" className="btn-ghost" onClick={()=>{ setFirst(''); setSecond(''); setThird(''); setName(''); setError(''); }}>Clear</button>
          </div>
        </form>

        <aside className="predictions-panel">
          <h3>Your Predictions</h3>
          <div className="predictions-list">
            {predictions.length === 0 && <p className="muted">No predictions yet. Make one above.</p>}
            {predictions.map(p => (
              <div className="prediction-card" key={p.id}>
                <div className="prediction-meta"><strong>{p.name}</strong> <small>{new Date(p.ts).toLocaleString()}</small></div>
                <ol className="prediction-ol">
                  {p.prediction.map(d => <li key={d}>{d}</li>)}
                </ol>
                <div className="prediction-actions">
                  <button className="btn-link" onClick={()=>removePrediction(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Predict;
