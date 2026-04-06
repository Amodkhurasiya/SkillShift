const pdfParse = require('pdf-parse');

exports.uploadResume = async (req, res) => {
  try {
    console.log('--- Upload Resume Request ---');
    if (!req.file) {
      console.log('No file found in request');
      return res.status(400).json({ message: 'No file uploaded' });
    }

    console.log('File detected:', req.file.originalname, 'Size:', req.file.size);

    let parse = pdfParse;
    
    const dataBuffer = req.file.buffer;
    console.log('Parsing PDF buffer...');
    const data = await parse(dataBuffer);

    console.log('PDF Stats:', data.info);
    
    // split text into lines and clean up empty lines
    const text = data.text;

    // Save to User Profile
    if (req.user && req.user.id) {
        await require('../models/User').findByIdAndUpdate(req.user.id, { resumeText: text });
    }

    res.json({ text, info: data.info });
  } catch (err) {
    console.error('Resume Upload Error:', err);
    res.status(500).json({ message: 'Error parsing PDF', error: err.message });
  }
};
