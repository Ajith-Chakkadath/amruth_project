import { verifyAccessToken } from '../../utils/jwt.js'
import { errorResponse } from '../../utils/apiResponse.js'
import Organizer from '../models/Organizer.model.js'

export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return errorResponse(res, 401, 'Access token missing')
    }

    const decoded = verifyAccessToken(token)
    req.user = decoded
    next()
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired token')
  }
}

// export const verifyOrganizerToken = (req, res, next) => {
//   try {
//     const token = req.headers.authorization?.split(' ')[1]

//     if (!token) {
//       return errorResponse(res, 401, 'Access token missing')
//     }

//     const decoded = verifyAccessToken(token)

//     if (decoded.role !== 'organizer') {
//       return errorResponse(res, 403, 'Access denied. Organizers only.')
//     }

//     req.organizer = decoded  // ✅ controller uses req.organizer.id
//     next()
//   } catch (error) {
//     return errorResponse(res, 401, 'Invalid or expired token')
//   }
// }

export const verifyOrganizerToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return errorResponse(res, 401, 'Access token missing')
    }

    const decoded = verifyAccessToken(token)

    if (decoded.type !== 'organizer') {
      return errorResponse(res, 403, 'Access denied. Organizers only.')
    }

    if (decoded.role !== 'organizer') {
      return errorResponse(res, 403, 'Access denied. Organizers only.')
    }

    const organizer = await Organizer.findOne({
      _id: decoded.id || decoded._id,
      isDeleted: { $ne: true },
      isActive: true,
    }).select('_id role')

    if (!organizer) {
      return errorResponse(res, 403, 'Organizer account is inactive or unavailable')
    }

    // 🔥 FIX: normalize structure (IMPORTANT, prevents future bugs)
    req.organizer = {
      id: decoded.id || decoded._id,   // safe fallback
      role: 'Organizer',
      model: 'Organizer',              // IMPORTANT for call system
    }

    next()
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired token')
  }
}

export default verifyToken
