import React, { useState } from 'react';

const UploadCard = () => {
  const [formData, setFormData] = useState({
    title: '',
    organizer: '',
    date: '',
    problem1: '',
    difficulty1: '',
    problem2: '',
    difficulty2: '',
    file: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // Convert date from YYYY-MM-DD to DD-MM-YYYY
    const [year, month, day] = formData.date.split('-');
    const formattedDate = `${day}-${month}-${year}`;

    // Append fields with correct backend keys
    data.append('csvFile', formData.file); // ✅ matches multer config
    data.append('title', formData.title);
    data.append('organizer', formData.organizer);
    data.append('date', formattedDate);
    data.append('problem1', formData.problem1);
    data.append('difficulty1', formData.difficulty1);
    data.append('problem2', formData.problem2);
    data.append('difficulty2', formData.difficulty2);

    try {
      const response = await fetch('/api/tests/upload', {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      alert('Upload successful!');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please check your inputs and try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-center">Enter the Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Test Title */}
        <div>
          <label className="block font-medium">Test Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Organizer */}
        <div>
          <label className="block font-medium">Organizer</label>
          <input
            type="text"
            name="organizer"
            value={formData.organizer}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Test Date */}
        <div>
          <label className="block font-medium">Test Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Problem 1 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Problem 1 Title</label>
            <input
              type="text"
              name="problem1"
              value={formData.problem1}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block font-medium">Difficulty</label>
            <select
              name="difficulty1"
              value={formData.difficulty1}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Problem 2 Title</label>
            <input
              type="text"
              name="problem2"
              value={formData.problem2}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block font-medium">Difficulty</label>
            <select
              name="difficulty2"
              value={formData.difficulty2}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        {/* CSV Upload */}
        <div>
          <label className="block font-medium">Upload CSV</label>
          <input
            type="file"
            name="file"
            accept=".csv"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default UploadCard;
