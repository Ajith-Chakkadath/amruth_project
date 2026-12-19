import multer from 'multer'
import path   from 'path'

// ─────────────────────────────────────────────
// MIME TYPES
// ─────────────────────────────────────────────
const IMAGE_MIMES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp'
]

const AUDIO_MIMES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/mpeg3',
  'audio/x-mpeg',
  'audio/x-mpeg-3',
  'audio/wav',
  'audio/ogg',
  'audio/mp4',
  'audio/aac',
  'audio/webm',
  'audio/x-m4a'
]

// ─────────────────────────────────────────────
// EXTENSIONS
// ─────────────────────────────────────────────
const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.gif', '.webp']

const AUDIO_EXT = [
  '.mp3',
  '.mpeg',
  '.wav',
  '.ogg',
  '.aac',
  '.m4a',
  '.webm'
]

// ─────────────────────────────────────────────
// FILE FILTER (FIXED)
// ─────────────────────────────────────────────
const createFileFilter = (allowedMimes, allowedExt) => {
  return (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()


    const isMimeValid = allowedMimes.includes(file.mimetype)
    const isExtValid  = allowedExt.includes(ext)

    if (
      isMimeValid ||
      isExtValid ||
      file.mimetype === 'application/octet-stream'
    ) {
      return cb(null, true)
    }

    return cb(
      new Error(`Invalid file type. Allowed: ${allowedMimes.join(', ')}`),
      false
    )
  }
}

// ─────────────────────────────────────────────
// MULTER FACTORY (NO S3 HERE ❗)
// ─────────────────────────────────────────────
const createUploader = (options) => {
  const {
    allowedMimes,
    allowedExt,
    maxSizeMB,
    fieldName,
  } = options

  // ✅ ALWAYS use memory storage
  const storage = multer.memoryStorage()

  return multer({
    storage,
    fileFilter: createFileFilter(allowedMimes, allowedExt),
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
  }).single(fieldName)
}

// ─────────────────────────────────────────────
// MIDDLEWARE WRAPPER
// ─────────────────────────────────────────────
const createMiddleware = (options) => {
  const uploader = createUploader(options)

  return (req, res, next) => {
    uploader(req, res, (err) => {
      if (!err) return next()

      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            success: false,
            message: `File too large. Maximum size is ${options.maxSizeMB}MB`,
          })
        }
        return res.status(400).json({ success: false, message: err.message })
      }

      return res.status(400).json({ success: false, message: err.message })
    })
  }
}

// ─────────────────────────────────────────────
// EXPORTS
// ─────────────────────────────────────────────

// Avatar
export const uploadCommunityAvatar = createMiddleware({
  allowedMimes: IMAGE_MIMES,
  allowedExt  : IMAGE_EXT,
  maxSizeMB   : 5,
  fieldName   : 'avatar',
})

// Image Message
export const uploadCommunityImage = createMiddleware({
  allowedMimes: IMAGE_MIMES,
  allowedExt  : IMAGE_EXT,
  maxSizeMB   : 10,
  fieldName   : 'image',
})

// Audio Message
export const uploadCommunityAudio = createMiddleware({
  allowedMimes: AUDIO_MIMES,
  allowedExt  : AUDIO_EXT,
  maxSizeMB   : 25,
  fieldName   : 'audio',
})
