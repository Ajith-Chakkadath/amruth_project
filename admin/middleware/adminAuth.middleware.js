import jwt   from 'jsonwebtoken'
import Admin  from '../models/Admin.model.js'
import { errorResponse } from '../../utils/apiResponse.js'

// ─────────────────────────────────────────────────────────────
// verifyAdminToken — protects all /api/admin/* routes
// ─────────────────────────────────────────────────────────────
export const verifyAdminToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 401, 'No token provided')
    }

    const token = authHeader.split(' ')[1]

    // console.log("🔐 TOKEN:", token)

    // ✅ MUST match generateAccessToken
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

    // console.log("✅ DECODED:", decoded)

    if (decoded.type !== 'admin') {
      return errorResponse(res, 403, 'Not an admin token')
    }

    const admin = await Admin.findById(decoded.id).select('role isActive')
    if (!admin || !admin.isActive || admin.role !== 'admin') {
      return errorResponse(res, 403, 'Admin account is inactive or unavailable')
    }

    req.admin = { ...decoded, role: admin.role }
    next()
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired token')
  }
}
