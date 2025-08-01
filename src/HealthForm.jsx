import React, { useState } from 'react';

function HealthForm({ onAdd }) {
  const [form, setForm] = useState({
    bloodPressure: '', sugar: '', height: '', weight: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ bloodPressure: '', sugar: '', height: '', weight: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Blood Pressure:</label>
      <input name="bloodPressure" value={form.bloodPressure} onChange={handleChange} />
      <label>Sugar:</label>
      <input name="sugar" value={form.sugar} onChange={handleChange} />
      <label>Height (cm):</label>
      <input name="height" value={form.height} onChange={handleChange} />
      <label>Weight (kg):</label>
      <input name="weight" value={form.weight} onChange={handleChange} />
      <button type="submit">Add Entry</button>
    </form>
  );
}

export default HealthForm;
