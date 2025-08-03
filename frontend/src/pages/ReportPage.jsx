// pages/ReportPage.jsx
import React, { useState } from 'react';
import ReportSelector from '../components/ReportSelector';
import ReportTable from '../components/ReportTable';
import axios from 'axios';

const ReportPage = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attempted, setAttempted] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [testInfo, setTestInfo] = useState(null);

  const handleFetchReport = async ({ section, date, attempted }) => {
    console.log('Params received:', section, date, attempted);
    setLoading(true);
    setError('');
    setReportData([]);
    setStats(null);
    setTestInfo(null);
    setAttempted(attempted);

    try {
      let route = '';
      if (section === 'ALL') {
        route = attempted ? `/${date}` : `/${date}/not_attempted`;
      } else {
        const sec = section.toLowerCase();
        route = attempted
          ? `/${date}/section_${sec}`
          : `/${date}/section_${sec}/not_attempted`;
      }

      const fullUrl = `http://localhost:5000/api/reports${route}`;
      console.log('Requesting:', fullUrl);

      const response = await axios.get(fullUrl);
      console.log('Final report data:', response.data);

      // ✅ Extract the array of students only
      setReportData(response.data.students || []);
      setStats(response.data.stats || null);
      setTestInfo(response.data.testInfo || null);
    } catch (err) {
      console.error('Error fetching report:', err);
      setError('Failed to fetch report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Debug logs
  console.log("Rendering ReportPage:");
  console.log("loading:", loading);
  console.log("error:", error);
  console.log("reportData:", reportData);
  console.log("length:", Array.isArray(reportData) ? reportData.length : 'not an array');
  console.log("stats:", stats);
  console.log("testInfo:", testInfo);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">📊 Student Report</h2>

      <ReportSelector onFetch={handleFetchReport} />

      {loading && (
        <div className="text-blue-600 text-center mt-6">Loading report...</div>
      )}

      {error && (
        <div className="text-red-600 text-center mt-6">{error}</div>
      )}

      {!loading && !error && (
        <>
          {/* ✅ Optional: Display test info */}
          {testInfo && (
            <div className="bg-green-50 border border-green-300 p-4 rounded mb-4">
              <h3 className="font-semibold text-lg mb-1">{testInfo.title}</h3>
              <p><strong>Date:</strong> {testInfo.date}</p>
              <p><strong>Organizer:</strong> {testInfo.organizer}</p>
              <p><strong>Problem 1:</strong> {testInfo.description.problem1.title}</p>
              <p>Maximum Score : {testInfo.description.problem1.maxScore}</p>
              <p><strong>Problem 2:</strong> {testInfo.description.problem2.title}</p>
              <p>Maximum Score : {testInfo.description.problem2.maxScore}</p>
            </div>
          )}

          {/* ✅ Optional: Display stats */}
          {stats && (
            <div className="bg-blue-50 border border-blue-300 p-4 rounded mb-4">
              <p><strong>Total Students:</strong> {stats.total}</p>
              <p><strong>Attempted:</strong> {stats.attempted}</p>
              <p><strong>Not Attempted:</strong> {stats.not_attempted}</p>
            </div>
          )}

          {/* ✅ Main Report Data Table */}
          {Array.isArray(reportData) && reportData.length > 0 ? (
            <>
              <ReportTable data={reportData} attempted={attempted} />
            </>
          ) : (
            <div className="text-gray-500 text-center mt-6">
              No records found for this filter.
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ReportPage;
