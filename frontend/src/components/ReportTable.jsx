// components/ReportTable.jsx
import React from 'react';

const ReportTable = ({ data, attempted }) => {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="text-gray-500 text-center mt-6">
        No student data to display.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th rowSpan="2" className="py-2 px-4 border">#</th>
            <th rowSpan="2" className="py-2 px-4 border">Name</th>
            <th rowSpan="2" className="py-2 px-4 border">Sec ID</th>
            <th rowSpan="2" className="py-2 px-4 border">Register No.</th>
            <th rowSpan="2" className="py-2 px-4 border">Section</th>

            {attempted && (
              <>
                <th colSpan="4" className="py-2 px-4 border">Problem 1</th>
                <th colSpan="4" className="py-2 px-4 border">Problem 2</th>
                <th rowSpan="2" className="py-2 px-4 border">Total Score</th>
              </>
            )}
          </tr>
          {attempted && (
            <tr>
              <th className="py-2 px-4 border">Language</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Time</th>
              <th className="py-2 px-4 border">Score</th>
              <th className="py-2 px-4 border">Language</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Time</th>
              <th className="py-2 px-4 border">Score</th>
            </tr>
          )}
        </thead>

        <tbody>
          {data.map((student, index) => (
            <tr key={student.secid || index} className="text-center hover:bg-gray-50">
              <td className="py-2 px-4 border">{index + 1}</td>
              <td className="py-2 px-4 border">{student.name || '-'}</td>
              <td className="py-2 px-4 border">{student.secid || '-'}</td>
              <td className="py-2 px-4 border">{student.register_number || '-'}</td>
              <td className="py-2 px-4 border">{student.section || '-'}</td>

              {attempted && (
                <>
                  {/* Problem 1 */}
                  <td className="py-2 px-4 border">{student.problem1?.language || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem1?.status || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem1?.time || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem1?.score ?? '-'}</td>

                  {/* Problem 2 */}
                  <td className="py-2 px-4 border">{student.problem2?.language || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem2?.status || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem2?.time || '-'}</td>
                  <td className="py-2 px-4 border">{student.problem2?.score ?? '-'}</td>

                  {/* Total */}
                  <td className="py-2 px-4 border">{student.totalScore ?? '-'}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportTable;
