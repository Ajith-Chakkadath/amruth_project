import { errorResponse } from '../../utils/apiResponse.js'

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return errorResponse(res, 403, 'Access denied')
    }
    next()
  }
}

export default requireRole