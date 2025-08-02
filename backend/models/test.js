// models/Test.js
const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organizer: { type: String, required: true },
  date: { type: String, required: true },
  description: {
    problem1: {
      title: String,
      maxScore: Number
    },
    problem2: {
      title: String,
      maxScore: Number
    }
  },
  students: [
    {
      name: String, // from masterlist
      secid: { type: String, required: true }, // from CSV
      register_number: String, // from masterlist
      section: String, // from masterlist

      problem1: {
        title: String,
        score: Number,
        language: String,
        time: Number,
        status: String
      },
      problem2: {
        title: String,
        score: Number,
        language: String,
        time: Number,
        status: String
      },
      totalScore: Number
    }
  ]
});

module.exports = mongoose.model('Test', testSchema);
