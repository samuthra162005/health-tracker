import React, { useState, useEffect } from 'react';
import './App.css';

const quotes = [
  "💖 You're not alone. Take one step at a time.",
  "🌱 Even slow progress is progress.",
  "💪 Breathe. You're stronger than you think.",
  "💎 Your health matters. You matter.",
  "☀️ One day at a time. Keep going."
];

function App() {
  const [form, setForm] = useState({ bloodPressure: '', sugar: '', height: '', weight: '' });
  const [entries, setEntries] = useState([]);
  const [alert, setAlert] = useState('');
  const [quote, setQuote] = useState('');

  useEffect(() => {
    fetchEntries();
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  const fetchEntries = async () => {
    const res = await fetch('http://localhost:3000/all-health');
    const data = await res.json();
    setEntries(data);
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleDateString() + ' 🗓️ ' + now.toLocaleTimeString() + ' ⏰';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bp = parseInt(form.bloodPressure);
    const sugar = parseInt(form.sugar);
    const weight = parseInt(form.weight);

    if (bp > 140 || sugar > 180 || weight > 100) {
      setAlert("🚨 Danger: Health readings are high. Take care and visit a doctor!");
    } else {
      setAlert("✅ All looks good. Keep it up! 💪");
    }

    await fetch('http://localhost:3000/add-health', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({ bloodPressure: '', sugar: '', height: '', weight: '' });
    fetchEntries();
  };

  return (
    <div className="book-container">
      <div className="book-page left">
        <h1>📘 Personal Health Journal</h1>
        <p className="datetime">{getCurrentDateTime()}</p>
        <p className="quote">✨ {quote}</p>
        <form onSubmit={handleSubmit}>
          <label>🩸 Blood Pressure</label>
          <input type="number" value={form.bloodPressure} onChange={(e) => setForm({ ...form, bloodPressure: e.target.value })} />
          <label>🍬 Sugar Level</label>
          <input type="number" value={form.sugar} onChange={(e) => setForm({ ...form, sugar: e.target.value })} />
          <label>📏 Height (cm)</label>
          <input type="number" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
          <label>⚖️ Weight (kg)</label>
          <input type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          <button type="submit">➕ Add Entry</button>
        </form>
        {alert && <p className="alert-msg">{alert}</p>}
      </div>

      <div className="book-page right">
        <h2>📝 Health Entries</h2>
        {entries.map((entry, index) => (
          <div className="entry-box" key={index}>
            <p>🗓️ {new Date(entry.date).toLocaleDateString()} ⏰ {new Date(entry.date).toLocaleTimeString()}</p>
            <p>🩸 BP: {entry.bloodPressure}</p>
            <p>🍬 Sugar: {entry.sugar}</p>
            <p>📏 Height: {entry.height} cm</p>
            <p>⚖️ Weight: {entry.weight} kg</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
