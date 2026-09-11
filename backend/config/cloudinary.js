const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const path = require('path');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/* ── Image storage (existing — for gallery, projects, etc.) ─────────────── */
const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'portfolio',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ quality: 'auto', fetch_format: 'auto' }],
  },
});

/* ── Document storage — PDF / PPT / PPTX / DOC / DOCX ───────────────────
   params MUST be a function when using resource_type: 'raw'              */
const ALLOWED_DOC_EXTS = ['.pdf', '.ppt', '.pptx', '.doc', '.docx'];

const documentStorage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_DOC_EXTS.includes(ext)) {
      throw new Error(`File type not allowed. Allowed: ${ALLOWED_DOC_EXTS.join(', ')}`);
    }
    const baseName = path.basename(file.originalname, ext);
    const safeName = baseName.replace(/[^a-zA-Z0-9_-]/g, '_');
    return {
      folder: 'portfolio/library',
      resource_type: 'raw',
      type: 'upload',           // makes URL publicly accessible
      access_mode: 'public',    // no auth required to fetch
      // Include extension in public_id — Cloudinary raw uploads don't auto-append it
      public_id: `${Date.now()}_${safeName}${ext}`,
      use_filename: false,
    };
  },
});

/* ── Thumbnail storage (cover images for library documents) ─────────────── */
const thumbnailStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'portfolio/library/thumbnails',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 800, quality: 'auto', fetch_format: 'auto' }],
  },
});

/* ── Markdown storage (.md README files for projects) ───────────────────────
   Stored as raw so the URL returns the raw text content directly           */
const markdownStorage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.md') {
      throw new Error('Only .md files are allowed.');
    }
    const baseName = path.basename(file.originalname, ext);
    const safeName = baseName.replace(/[^a-zA-Z0-9_-]/g, '_');
    return {
      folder: 'portfolio/readmes',
      resource_type: 'raw',
      type: 'upload',
      access_mode: 'public',
      public_id: `${Date.now()}_${safeName}${ext}`,
      use_filename: false,
    };
  },
});

/* ── Multer instances ────────────────────────────────────────────────────── */
const upload = multer({ storage: imageStorage });

const uploadDocument = multer({
  storage: documentStorage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB max
});

const uploadThumbnail = multer({ storage: thumbnailStorage });

const uploadMarkdown = multer({
  storage: markdownStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
});

module.exports = { cloudinary, upload, uploadDocument, uploadThumbnail, uploadMarkdown };
