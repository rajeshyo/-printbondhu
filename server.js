const express = require('express');
const multer = require('multer');
const { google } = require('googleapis');
const path = require('path');
const cors = require('cors');
const stream = require('stream');
const fs = require('fs'); // Node.js File System module

const app = express();
const PORT = 3000;

// --- CORS Setup ---
// This is crucial for allowing your frontend to communicate with this backend.
// We explicitly define the allowed origins for better security.
app.use(cors({
    // The origin of your frontend application (default for Live Server)
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500'] 
}));

// --- Google Drive API Setup ---
const KEYFILEPATH = path.join(__dirname, 'credentials.json');

// Check if the credentials file exists before starting. This provides a much clearer error.
if (!fs.existsSync(KEYFILEPATH)) {
    console.error("----------------------------------------------------------------\n");
    console.error("মারাত্মক ত্রুটি: 'credentials.json' ফাইলটি অনুপস্থিত!");
    console.error(`সার্ভারটি এখানে ফাইলটি খুঁজেছে: ${KEYFILEPATH}`);
    console.error("অনুগ্রহ করে গুগল ক্লাউড থেকে আপনার সার্ভিস অ্যাকাউন্ট কী ডাউনলোড করুন, এটিকে 'credentials.json' নামে পরিবর্তন করুন এবং প্রজেক্টের মূল ডিরেক্টরিতে রাখুন।");
    console.error("\n----------------------------------------------------------------");
    process.exit(1); // Stop the server from running without credentials.
}

const SCOPES = ['https://www.googleapis.com/auth/drive'];
const FOLDER_ID = '1_Z52VAMZZQ4xidhK41KB3dr4_Iiuvmfr'; // The ID of your Google Drive folder

const auth = new google.auth.GoogleAuth({
    keyFile: KEYFILEPATH,
    scopes: SCOPES,
});

const drive = google.drive({ version: 'v3', auth });

// --- Multer Setup for file handling in memory ---
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// --- API Endpoint for File Upload ---
app.post('/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('কোনো ফাইল আপলোড করা হয়নি।');
        }

        console.log('Received file:', req.file.originalname);

        const bufferStream = new stream.PassThrough();
        bufferStream.end(req.file.buffer);

        const { data } = await drive.files.create({
            media: {
                mimeType: req.file.mimetype,
                body: bufferStream,
            },
            requestBody: {
                name: req.file.originalname,
                parents: [FOLDER_ID],
            },
            supportsAllDrives: true, // Important for compatibility with both "My Drive" and "Shared Drives"
            fields: 'id,name',
        });

        console.log('File uploaded successfully to Google Drive. File ID:', data.id);
        res.status(200).json({ success: true, message: 'ফাইল সফলভাবে আপলোড করা হয়েছে!', fileId: data.id });
    } catch (error) {
        console.error('Error uploading to Google Drive:', error.message);
        res.status(500).send('গুগল ড্রাইভে ফাইল আপলোড করতে ত্রুটি হয়েছে।');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Ready to receive file uploads.');
});