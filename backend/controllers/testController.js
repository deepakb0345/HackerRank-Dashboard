const fs = require('fs');
const csv = require('csv-parser');
const Test = require('../models/test');
const masterlist = require('../data/masterlist.json'); // ← Assume you’ll load this from a JSON for now

const uploadTestResults = async (req, res) => {
  try {
    const filePath = req.file.path;
    const { title, organizer, date, problem1, problem2, difficulty1, difficulty2 } = req.body;

    const rawData = [];

    // 1. Parse the uploaded CSV
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        rawData.push(row);
      })
      .on('end', async () => {
        // 2. Group entries by secid
        const grouped = {};
        rawData.forEach((row) => {
          const secid = row.Name.trim().toLowerCase();
          if (!grouped[secid]) grouped[secid] = [];
          grouped[secid].push(row);
        });

        const difficultyToMaxScore = {
            easy: 20,
            medium: 30,
            hard: 50
        };

        const students = [];

        for (const secid in grouped) {
          const entries = grouped[secid];

          const result = {
            secid,
            name: '',
            register_number: '',
            section: '',
            problem1: {
              title: problem1,
              score: 0,
              language: '',
              time: '',
              status: 'Not Solved'
            },
            problem2: {
              title: problem2,
              score: 0,
              language: '',
              time: '',
              status: 'Not Solved'
            },
            totalScore: 0
          };

          // 3. Match from masterlist
          const studentData = masterlist.find(s => s.secid.toLowerCase() === secid);
          if (studentData) {
            result.name = studentData.Name;
            result.register_number = studentData.register_number;
            result.section = studentData.section;
          }

          // 4. Process each problem (pick best score if multiple attempts)
          for (const entry of entries) {
            const probTitle = entry.Problem.trim();
            const score = parseFloat(entry.Score || 0);
            const status = entry.Status;
            const lang = entry.Language;
            const time = entry.Time;

            if (probTitle === problem1 && score > result.problem1.score) {
              result.problem1 = {
                title: problem1,
                score,
                language: lang,
                time,
                status
              };
            }

            if (probTitle === problem2 && score > result.problem2.score) {
              result.problem2 = {
                title: problem2,
                score,
                language: lang,
                time,
                status
              };
            }
          }

          // 5. Calculate total score
          result.totalScore = result.problem1.score + result.problem2.score;

          students.push(result);
        }

        // 6. Save Test Document
        const test = new Test({
          title,
          organizer,
          date: date,
          description: {
            problem1: { title: problem1, maxScore: difficultyToMaxScore[difficulty1.toLowerCase()] || 0 },
            problem2: { title: problem2, maxScore: difficultyToMaxScore[difficulty2.toLowerCase()] || 0 }
        },
          students
        });

        await test.save();

        // 7. Cleanup & Response
        fs.unlinkSync(filePath); // remove uploaded CSV
        res.status(200).json({ message: 'Test results uploaded successfully', test });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to process CSV file' });
  }
};

module.exports = {
  uploadTestResults
};
