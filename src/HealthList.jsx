import React from 'react';

const getQuote = () => {
  const quotes = [
    "You're not alone, even on hard days 💖",
    "Breathe. You're doing better than you think.",
    "Small steps every day make a big difference 🌱",
    "Your health matters, and so do you 💫"
  ];
  const today = new Date().getDate();
  return quotes[today % quotes.length];
};

function HealthList({ entries }) {
  const checkAbnormal = (entry) => {
    const bp = parseInt(entry.bloodPressure);
    const sugar = parseInt(entry.sugar);
    const weight = parseInt(entry.weight);

    return (bp > 140 || bp < 90 || sugar > 180 || sugar < 70 || weight > 100);
  };

  return (
    <div>
      <h2>Your Records</h2>
      {entries.map((entry) => (
        <div key={entry._id} className={`entry-card ${checkAbnormal(entry) ? 'warning' : ''}`}>
          <p><strong>Date:</strong> {entry.date} | <strong>Time:</strong> {entry.time}</p>
          <p>BP: {entry.bloodPressure} mmHg</p>
          <p>Sugar: {entry.sugar} mg/dL</p>
          <p>Height: {entry.height} cm</p>
          <p>Weight: {entry.weight} kg</p>
          {checkAbnormal(entry) && (
            <div className="warning-msg">
              ⚠️ Take care. Go to hospital.
              <p className="quote">💬 {getQuote()}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default HealthList;
