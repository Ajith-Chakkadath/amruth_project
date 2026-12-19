import express from 'express'
import {
  getUsers,
  getUserDetail,
  toggleUserBlock,
  deleteUser,
} from '../controllers/user.controller.js'

import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getUsers)
router.get('/:userId', verifyAdminToken, getUserDetail)
router.patch('/:userId/toggle-block', verifyAdminToken, toggleUserBlock)
router.delete('/:userId', verifyAdminToken, deleteUser)

export default router
