import multer from 'multer'
import path from 'path'

// ─────────────────────────────────────────────
// MIME + EXTENSIONS
// ─────────────────────────────────────────────
const IMAGE_MIMES = [
  'image/jpeg','image/jpg','image/png','image/gif','image/webp'
]
const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.gif', '.webp']

const AUDIO_MIMES = [
  'audio/mpeg','audio/mp3','audio/wav','audio/x-wav',
  'audio/ogg','application/ogg','audio/mp4',
  'audio/aac','audio/webm','audio/x-m4a'
]
const AUDIO_EXT = ['.mp3', '.wav', '.mpeg', '.ogg', '.aac', '.m4a', '.webm']

// ─────────────────────────────────────────────
// FILE FILTER (FIXED)
// ─────────────────────────────────────────────
const createFileFilter = (allowedMimes, allowedExt) => {
  return (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()

    const isMimeValid = allowedMimes.includes(file.mimetype)
    const isExtValid  = allowedExt.includes(ext)

    // ✅ allow if mime OR extension matches
    if (
      isMimeValid ||
      isExtValid ||
      (file.mimetype === 'application/octet-stream' && isExtValid)
    ) {
      return cb(null, true)
    }

    return cb(new Error('Invalid file type'), false)
  }
}

// ─────────────────────────────────────────────
// CREATE UPLOADER (MEMORY STORAGE)
// ─────────────────────────────────────────────
const createUploader = ({ allowedMimes, allowedExt, maxSizeMB, fieldName }) => {

  return multer({
    storage: multer.memoryStorage(),   // ✅ important
    fileFilter: createFileFilter(allowedMimes, allowedExt), // ✅ fixed
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
  }).single(fieldName)
}

// ─────────────────────────────────────────────
// LAZY MIDDLEWARE CREATOR
// ─────────────────────────────────────────────
const createMiddleware = (options) => {
  let _uploader = null

  return (req, res, next) => {
    try {
      if (!_uploader) {
        _uploader = createUploader(options)
      }

      _uploader(req, res, (err) => {
        if (!err) return next()

        if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            success: false,
            message: `File too large. Max ${options.maxSizeMB}MB`,
          })
        }

        return res.status(400).json({
          success: false,
          message: err.message,
        })
      })
    } catch (error) {
      console.error('UPLOAD ERROR:', error)
      return res.status(500).json({
        success: false,
        message: 'Upload error',
      })
    }
  }
}

// ─────────────────────────────────────────────
// EXPORTS
// ─────────────────────────────────────────────

// Image messages — max 10MB
export const uploadMessageImage = createMiddleware({
  allowedMimes: IMAGE_MIMES,
  allowedExt  : IMAGE_EXT,
  maxSizeMB   : 10,
  fieldName   : 'image',
})

// Audio messages — max 25MB
export const uploadMessageAudio = createMiddleware({
  allowedMimes: AUDIO_MIMES,
  allowedExt  : AUDIO_EXT,
  maxSizeMB   : 25,
  fieldName   : 'audio',
})