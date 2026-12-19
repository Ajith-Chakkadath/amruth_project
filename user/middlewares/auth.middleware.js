// import { verifyAccessToken } from '../../utils/jwt.js'
// import { errorResponse } from '../../utils/apiResponse.js'

// export const verifyToken = (req, res, next) => {
//   try {
//     const token = req.headers.authorization?.split(' ')[1]

//     if (!token) {
//       return errorResponse(res, 401, 'Access token missing')
//     }

//     const decoded = verifyAccessToken(token)
//     req.user = decoded
//     next()
//   } catch (error) {
//     return errorResponse(res, 401, 'Invalid or expired token')
//   }
// }

// export default verifyToken

// // ─────────────────────────────────────────────────────────────
// // ADD THIS to your existing auth.middleware.js
// //
// // optionalAuth — sets req.user if token present, but never blocks
// // the request if token is missing or invalid.
// // Used on GET /api/user/events/:id so both logged-in and
// // logged-out users can view event details.
// // ─────────────────────────────────────────────────────────────
// export const optionalAuth = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       req.user = null;   // no token — continue as guest
//       return next();
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded; // { id, email, ... }
//     next();
//   } catch (err) {
//     // Invalid/expired token — treat as guest, don't block
//     req.user = null;
//     next();
//   }
// };

import { verifyAccessToken } from '../../utils/jwt.js'
import { errorResponse } from '../../utils/apiResponse.js'

// middleware/auth.middleware.js

import User from '../models/User.model.js'


export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return errorResponse(res, 401, 'Not authorized')
    }

    const decoded = verifyAccessToken(token)

    if (decoded.type !== 'user') {
      return errorResponse(res, 401, 'Invalid token')
    }

    const user = await User.findById(decoded.id)

    if (!user) {
      return errorResponse(res, 404, 'User not found')
    }

    // ✅ BLOCK deleted users
    if (user.isDeleted || user.isActive === false) {
      return errorResponse(res, 403, 'Account is deleted or inactive')
    }

    req.user = user
    next()
  } catch (err) {
    return errorResponse(res, 401, 'Invalid token')
  }
}

// ── protect — blocks request if no valid token ────────────────
export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return errorResponse(res, 401, 'Access token missing')
    }

    const decoded = verifyAccessToken(token)

    if (decoded.type !== 'user') {
      return errorResponse(res, 401, 'Invalid or expired token')
    }

    req.user = decoded
    next()
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired token')
  }
}



// ── optionalAuth — never blocks, sets req.user if token valid ──
export const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      req.user = null   // guest — no token, continue
      return next()
    }

    const decoded = verifyAccessToken(token)

    if (decoded.type !== 'user') {
      req.user = null
      return next()
    }

    req.user = decoded  // logged in — set user
    next()
  } catch (err) {
    req.user = null     // bad/expired token — treat as guest
    next()
  }
}

export default verifyToken
