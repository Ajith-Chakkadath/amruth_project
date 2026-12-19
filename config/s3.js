import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { randomUUID } from 'node:crypto'
import dotenv from 'dotenv'

dotenv.config()

// ─────────────────────────────────────────────
// SANITIZE ENV
// ─────────────────────────────────────────────
const sanitizeCredential = (v) => {
  if (!v || typeof v !== 'string') return v
  let s = v.trim()
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    s = s.slice(1, -1)
  }
  return s
}

const accessKeyId     = sanitizeCredential(process.env.AWS_ACCESS_KEY_ID)
const secretAccessKey = sanitizeCredential(process.env.AWS_SECRET_ACCESS_KEY)
const region          = sanitizeCredential(process.env.AWS_REGION) || 'ap-south-1'
const bucketName      = sanitizeCredential(process.env.AWS_BUCKET_NAME)

if (!accessKeyId || !secretAccessKey || !bucketName) {
  console.error('⚠️ AWS S3 configuration missing!')
} else {
  console.log('✅ AWS S3 configured successfully')
}

// ─────────────────────────────────────────────
// S3 CLIENT
// ─────────────────────────────────────────────
const s3Client = new S3Client({
  region,
  credentials: { accessKeyId, secretAccessKey },
})

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const sanitizePathPart = (value = '') =>
  String(value)
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9/_-]/g, '')

const createObjectUrl = (key) =>
  `https://${bucketName}.s3.${region}.amazonaws.com/${key}`

const getObjectKeyFromUrl = (value = '') => {
  if (!value) return ''
  if (!/^https?:\/\//i.test(value)) return value.replace(/^\/+/, '')

  try {
    const url = new URL(value)
    return decodeURIComponent(url.pathname.replace(/^\/+/, ''))
  } catch {
    return ''
  }
}

// ─────────────────────────────────────────────
// EXTENSION DETECTOR (FIXED)
// ─────────────────────────────────────────────
const getFileExtension = (fileName = '', contentType = '') => {
  const ext = fileName.split('.').pop()?.toLowerCase()
  if (ext) return ext

  const map = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',

    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/wav': 'wav',
    'audio/ogg': 'ogg',
    'audio/aac': 'aac',
    'audio/webm': 'webm',
    'audio/mp4': 'm4a',
  }

  return map[contentType] || 'bin'
}

// ─────────────────────────────────────────────
// CORE UPLOAD FUNCTION
// ─────────────────────────────────────────────
const putObjectToS3 = async ({
  key,
  body,
  contentType = 'application/octet-stream',
  cacheControl,
  metadata,
}) => {
  if (!body) throw new Error('File buffer is required')
  if (!key) throw new Error('S3 key is required')

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: cacheControl,
      Metadata: metadata,
    })
  )

  return {
    bucket: bucketName,
    key,
    url: createObjectUrl(key),
    contentType,
  }
}

// ─────────────────────────────────────────────
// IMAGE UPLOAD
// ─────────────────────────────────────────────
const uploadImageToS3 = async (file, options = {}) => {
  const body = file?.buffer
  if (!body) throw new Error('Image buffer required')

  const contentType = file.mimetype || 'image/jpeg'

  if (!contentType.startsWith('image/')) {
    throw new Error('Only image uploads are allowed')
  }

  const folder = sanitizePathPart(options.folder || 'uploads/images')
  const ext    = getFileExtension(file.originalname, contentType)

  const key = `${folder}/${Date.now()}-${randomUUID()}.${ext}`

  return putObjectToS3({
    key,
    body,
    contentType,
    cacheControl: 'public, max-age=31536000',
  })
}

// ─────────────────────────────────────────────
// AUDIO UPLOAD (NEW FIX)
// ─────────────────────────────────────────────
const uploadAudioToS3 = async (file, options = {}) => {
  const body = file?.buffer
  if (!body) throw new Error('Audio buffer required')

  const contentType = file.mimetype || 'audio/mpeg'
  const ext = file.originalname.split('.').pop()?.toLowerCase()

  const allowedExt = ['mp3', 'mpeg', 'wav', 'ogg', 'aac', 'm4a', 'webm']

  // ✅ FIX: allow by extension ALSO (very important)
  if (
    !contentType.startsWith('audio/') &&
    contentType !== 'application/octet-stream' &&
    !allowedExt.includes(ext)
  ) {
    throw new Error('Only audio uploads are allowed')
  }

  const folder = sanitizePathPart(options.folder || 'uploads/audio')

  const key = `${folder}/${Date.now()}-${randomUUID()}.${ext || 'mp3'}`

  return putObjectToS3({
    key,
    body,
    contentType,
  })
}

// ─────────────────────────────────────────────
// DELETE FILE
// ─────────────────────────────────────────────
const deleteFileFromS3 = async (keyOrUrl) => {
  const key = getObjectKeyFromUrl(keyOrUrl)
  if (!key) throw new Error('Invalid S3 key/url')

  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
  )

  return { key, deleted: true }
}

// ─────────────────────────────────────────────
// EXPORTS
// ─────────────────────────────────────────────
export {
  s3Client,
  bucketName,
  region,
  createObjectUrl,
  getObjectKeyFromUrl,
  putObjectToS3,
  uploadImageToS3,
  uploadAudioToS3,   // ✅ NEW
  deleteFileFromS3,  // ✅ renamed generic
}