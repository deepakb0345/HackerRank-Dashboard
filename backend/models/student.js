// backend/models/studentModel.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  secid: {
    type: String,
    required: true,
    unique: true,
  },
  register_number: {
    type: String,
    required: true,
  },
  section: {
    type: String,
    enum: ['A', 'B', 'C'],
    required: true,
  },
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
