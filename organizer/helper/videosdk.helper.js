import jwt  from 'jsonwebtoken'
import axios from 'axios'

// ─────────────────────────────────────────────────────────────
// Add to your .env:
//   VIDEOSDK_API_KEY=your_api_key
//   VIDEOSDK_SECRET_KEY=your_secret_key
//   VIDEOSDK_API_ENDPOINT=https://api.videosdk.live
//
// Get free credentials: https://app.videosdk.live/
// ─────────────────────────────────────────────────────────────
const API_KEY      = process.env.VIDEOSDK_API_KEY
const SECRET_KEY   = process.env.VIDEOSDK_SECRET_KEY
const API_ENDPOINT = process.env.VIDEOSDK_API_ENDPOINT || 'https://api.videosdk.live'

// ─────────────────────────────────────────────────────────────
// Generate VideoSDK JWT token (one per participant)
// ─────────────────────────────────────────────────────────────
export const generateVideoSDKToken = (isHost = false) => {
  if (!API_KEY || !SECRET_KEY) {
    throw new Error('VIDEOSDK_API_KEY and VIDEOSDK_SECRET_KEY missing in .env')
  }
  return jwt.sign(
    { apikey: API_KEY, permissions: isHost ? ['allow_join', 'allow_mod'] : ['allow_join'], version: 2 },
    SECRET_KEY,
    { algorithm: 'HS256', expiresIn: '24h' }
  )
}

// ─────────────────────────────────────────────────────────────
// Create a new VideoSDK room — returns { roomId }
// ─────────────────────────────────────────────────────────────
export const createVideoSDKRoom = async () => {
  const token = generateVideoSDKToken(true)
  const res   = await axios.post(
    `${API_ENDPOINT}/v2/rooms`,
    {},
    { headers: { Authorization: token, 'Content-Type': 'application/json' } }
  )
  return res.data   // { roomId: 'abc-def-xyz' }
}
