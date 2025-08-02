const express = require('express');
const router = express.Router();
const multer = require('multer');
const testController = require('../controllers/testController');

const upload = multer({ dest: 'uploads/' }); // temporary storage

router.post('/upload', upload.single('csvFile'), testController.uploadTestResults);

module.exports = router;
