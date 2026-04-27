const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// הגדרת אחסון קבצים (פנקס חיסונים וכו')
const upload = multer({ dest: 'uploads/' });

// חיבור למסד הנתונים
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('מחובר ל-MongoDB בהצלחה'))
    .catch(err => console.error('שגיאת חיבור:', err));

// מבנה הנתונים (סכימה)
const RegistrationSchema = new mongoose.Schema({
    childName: String,
    childId: String,
    childDob: Date,
    parentName: String,
    phone: String,
    email: String,
    medicalFileUrl: String,
    submittedAt: { type: Date, default: Date.now }
});
const Registration = mongoose.model('Registration', RegistrationSchema);

// נתיב קבלת הנתונים מהטופס
app.post('/api/register', upload.single('medicalFile'), async (req, res) => {
    try {
        const newEntry = new Registration({
            ...req.body,
            medicalFileUrl: req.file ? req.file.path : null
        });
        await newEntry.save();
        res.status(200).send('הרישום בוצע בהצלחה!');
    } catch (error) {
        res.status(500).send('שגיאה בשמירת הנתונים');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));