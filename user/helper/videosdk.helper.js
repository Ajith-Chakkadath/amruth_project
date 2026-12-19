import jwt  from 'jsonwebtoken'
import axios from 'axios'

// ─────────────────────────────────────────────────────────────
// VideoSDK Credentials — add to your .env file:
//   VIDEOSDK_API_KEY=your_api_key_here
//   VIDEOSDK_SECRET_KEY=your_secret_key_here
//   VIDEOSDK_API_ENDPOINT=https://api.videosdk.live
//
// Get credentials from: https://app.videosdk.live/
// ─────────────────────────────────────────────────────────────
const API_KEY      = process.env.VIDEOSDK_API_KEY
const SECRET_KEY   = process.env.VIDEOSDK_SECRET_KEY
const API_ENDPOINT = process.env.VIDEOSDK_API_ENDPOINT || 'https://api.videosdk.live'

// ─────────────────────────────────────────────────────────────
// STEP 1: Generate VideoSDK JWT token
// This token is used to authenticate API calls + join rooms
// Each participant gets their own token
// ─────────────────────────────────────────────────────────────
export const generateVideoSDKToken = (_actorId = null, isHost = false) => {
  if (!API_KEY || !SECRET_KEY) {
    throw new Error('VIDEOSDK_API_KEY and VIDEOSDK_SECRET_KEY are required in .env')
  }

  const payload = {
    apikey      : API_KEY,
    permissions : isHost ? ['allow_join', 'allow_mod'] : ['allow_join'],
    version     : 2,
  }

  // Token valid for 24 hours
  const token = jwt.sign(payload, SECRET_KEY, {
    algorithm: 'HS256',
    expiresIn : '24h',
  })

  return token
}

// ─────────────────────────────────────────────────────────────
// STEP 2: Create a VideoSDK meeting room
// Returns a roomId that all participants use to join
// ─────────────────────────────────────────────────────────────
export const createVideoSDKRoom = async () => {
  const token = generateVideoSDKToken(null, true)

  const response = await axios.post(
    `${API_ENDPOINT}/v2/rooms`,
    {},
    {
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
    }
  )

  // Returns: { roomId: "abc-def-xyz", ... }
  return response.data
}

// ─────────────────────────────────────────────────────────────
// STEP 3: Validate that a room exists (optional check)
// ─────────────────────────────────────────────────────────────
export const validateVideoSDKRoom = async (roomId) => {
  const token = generateVideoSDKToken(null, true)

  try {
    const response = await axios.get(
      `${API_ENDPOINT}/v2/rooms/validate/${roomId}`,
      {
        headers: { Authorization: token },
      }
    )
    return response.data
  } catch {
    return null
  }
}

// ─────────────────────────────────────────────────────────────
// STEP 4: Get room details (participants, status)
// ─────────────────────────────────────────────────────────────
export const getVideoSDKRoomDetails = async (roomId) => {
  const token = generateVideoSDKToken(null, true)

  try {
    const response = await axios.get(
      `${API_ENDPOINT}/v2/sessions?roomId=${roomId}`,
      {
        headers: { Authorization: token },
      }
    )
    return response.data
  } catch {
    return null
  }
}
