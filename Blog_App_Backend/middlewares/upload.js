import multer from 'multer';
import { config } from 'dotenv';
import path from 'path';
import fs from 'fs';

config();

// Ensure local uploads directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

console.log("Using local storage for file uploads");

export const upload = multer({ storage: storage });
