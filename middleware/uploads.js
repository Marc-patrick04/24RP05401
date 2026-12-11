const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadRoot = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadRoot, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = file.fieldname === 'dissertation' ? 'dissertations' :
      file.fieldname === 'sourceCode' ? 'source-codes' : 'progress';
    const destination = path.join(uploadRoot, folder);
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  filename: (req, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '');
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${safeExt}`);
  }
});

const allowed = new Set([
  '.pdf', '.doc', '.docx', '.zip', '.rar', '.7z', '.txt'
]);

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024, files: 2 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.has(ext)) return cb(new Error('File type not allowed. Use PDF, DOC/DOCX, ZIP, RAR, 7Z or TXT.'));
    cb(null, true);
  }
});

module.exports = upload;
