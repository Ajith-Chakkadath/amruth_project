import express from 'express'
import {
  getOrganizers,
  getOrganizerDetail,
  blockUnblockOrganizer,
  deleteOrganizer,
} from '../controllers/organizer.controller.js'

import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getOrganizers)
router.get('/:organizerId', verifyAdminToken, getOrganizerDetail)
router.patch('/:organizerId/block', verifyAdminToken, blockUnblockOrganizer)
router.delete('/:organizerId', verifyAdminToken, deleteOrganizer)

export default router
