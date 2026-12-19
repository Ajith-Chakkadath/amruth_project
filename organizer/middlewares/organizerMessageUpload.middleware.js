import multer from 'multer'
import path   from 'path'

// ─────────────────────────────────────────────────────────────
// Lazy-init multer middleware for organizer message uploads
// Uses memory storage → buffer passed to uploadImageToS3
// Falls back to disk storage when no AWS_S3_BUCKET configured
// ─────────────────────────────────────────────────────────────

const IMAGE_MIMES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
const AUDIO_MIMES = [
  'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg',
  'audio/mp4', 'audio/aac', 'audio/webm', 'audio/x-m4a',
]

// ── Memory storage (for S3 upload via buffer) ────────────────
const memoryStorage = multer.memoryStorage()

const imageUploader = multer({
  storage   : memoryStorage,
  fileFilter: (_req, file, cb) => {
    IMAGE_MIMES.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error('Only image files allowed (jpeg, png, gif, webp)'), false)
  },
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).single('image')

const audioUploader = multer({
  storage   : memoryStorage,
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().slice(1)
    const allowedExts = ['mp3', 'mpeg', 'wav', 'ogg', 'aac', 'm4a', 'webm']
    const valid = AUDIO_MIMES.includes(file.mimetype) ||
                  file.mimetype === 'application/octet-stream' ||
                  allowedExts.includes(ext)
    valid ? cb(null, true) : cb(new Error('Only audio files allowed'), false)
  },
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
}).single('audio')

// ── Wrapper: convert multer callback to express middleware ────
const wrapMulter = (uploader) => (req, res, next) => {
  uploader(req, res, (err) => {
    if (!err) return next()
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      const mb = err.field === 'audio' ? '25' : '10'
      return res.status(400).json({ success: false, message: `File too large. Max ${mb}MB` })
    }
    return res.status(400).json({ success: false, message: err.message })
  })
}

export const uploadMsgImage = wrapMulter(imageUploader)
export const uploadMsgAudio = wrapMulter(audioUploader)