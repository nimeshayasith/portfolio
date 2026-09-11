const router = require('express').Router();
const https  = require('https');
const { Readable } = require('stream');
const ctrl = require('../controllers/libraryController');
const { protect } = require('../middleware/auth');
const { uploadDocument, uploadThumbnail } = require('../config/cloudinary');

// ── Content-Type map by extension ──────────────────────────────────────────
const EXT_TYPES = {
  pdf:  'application/pdf',
  ppt:  'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  doc:  'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

// Cloudinary Admin API Basic Auth header
const CLOUDINARY_AUTH = 'Basic ' + Buffer.from(
  `${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`
).toString('base64');
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;

// Extract public_id from a Cloudinary raw URL
// https://res.cloudinary.com/{cloud}/raw/upload/v123/folder/file.pdf → folder/file.pdf
function extractPublicId(url) {
  const m = url.match(/\/raw\/upload\/(?:v\d+\/)?(.+?)(\?.*)?$/);
  return m ? m[1] : null;
}

// ── PDF/Doc proxy ──────────────────────────────────────────────────────────
// Uses the Cloudinary Admin API download endpoint (Basic Auth) which works
// regardless of CDN delivery restrictions on the account.
router.get('/proxy', (req, res) => {
  const fileUrl = decodeURIComponent(req.query.url || '');
  if (!fileUrl || !fileUrl.startsWith('http')) {
    return res.status(400).send('Invalid URL');
  }

  const ext = fileUrl.split('?')[0].split('.').pop().toLowerCase();
  const contentType = EXT_TYPES[ext] || 'application/pdf';

  const publicId = extractPublicId(fileUrl);
  if (!publicId) {
    return res.status(400).send('Could not parse public_id from URL');
  }

  const apiPath = `/v1_1/${CLOUD_NAME}/raw/download?public_id=${encodeURIComponent(publicId)}&resource_type=raw&type=upload`;

  const options = {
    hostname: 'api.cloudinary.com',
    path: apiPath,
    method: 'GET',
    headers: {
      Authorization: CLOUDINARY_AUTH,
      'User-Agent': 'PortfolioBackend/1.0',
    },
  };

  const proxyReq = https.get(options, (proxyRes) => {
    if (proxyRes.statusCode !== 200) {
      console.error(`[proxy] Cloudinary returned ${proxyRes.statusCode} for ${publicId}`);
      return res.status(proxyRes.statusCode).send(`Upstream error: ${proxyRes.statusCode}`);
    }

    res.set('Content-Type', contentType);
    res.set('Content-Disposition', 'inline');
    res.removeHeader('X-Frame-Options');
    res.removeHeader('Content-Security-Policy');
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error('[proxy] request error:', err.message);
    res.status(502).send('Failed to fetch file');
  });
});

// ── Public routes ──────────────────────────────────────────────────────────
router.get('/',    ctrl.getLibrary);
router.get('/:id', ctrl.getLibraryItem);

// ── Admin upload helpers ───────────────────────────────────────────────────
router.post('/upload/document',  protect, uploadDocument.single('file'),       ctrl.uploadDocument);
router.post('/upload/thumbnail', protect, uploadThumbnail.single('thumbnail'), ctrl.uploadThumbnail);

// ── Admin CRUD ─────────────────────────────────────────────────────────────
router.post('/',      protect, ctrl.createLibraryItem);
router.put('/:id',   protect, ctrl.updateLibraryItem);
router.delete('/:id', protect, ctrl.deleteLibraryItem);

module.exports = router;
