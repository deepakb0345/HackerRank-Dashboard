// components/ReportSelector.jsx
import React, { useState } from 'react';

const ReportSelector = ({ onFetch }) => {
  const [date, setDate] = useState('');
  const [section, setSection] = useState('ALL');
  const [attempted, setAttempted] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date) {
      alert('Please select a test date.');
      return;
    }

    // Convert date from YYYY-MM-DD to DD-MM-YYYY
    const [year, month, day] = date.split('-');
    const formattedDate = `${day}-${month}-${year}`;
    console.log(`Fetching report for: ${formattedDate}, Section: ${section}, Attempted: ${attempted}`);
    onFetch({ date: formattedDate, section, attempted });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow p-4 rounded flex flex-wrap gap-4 justify-between">
      {/* Date Picker */}
      <div className="flex flex-col">
        <label className="font-medium">Test Date</label>
        <input
          type="date"
          className="border px-3 py-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      {/* Section Selector */}
      <div className="flex flex-col">
        <label className="font-medium">Section</label>
        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="ALL">All</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>
      </div>

      {/* Attempted / Not Attempted */}
      <div className="flex flex-col">
        <label className="font-medium">Status</label>
        <select
          value={attempted ? 'attempted' : 'not_attempted'}
          onChange={(e) => setAttempted(e.target.value === 'attempted')}
          className="border px-3 py-2 rounded"
        >
          <option value="attempted">Attempted</option>
          <option value="not_attempted">Not Attempted</option>
        </select>
      </div>

      {/* Button */}
      <div className="flex items-end">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          View Report
        </button>
      </div>
    </form>
  );
};

export default ReportSelector;
