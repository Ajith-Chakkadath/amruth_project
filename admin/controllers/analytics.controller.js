import User         from '../../user/models/User.model.js'
import Organizer    from '../../organizer/models/Organizer.model.js'
import Event        from '../../organizer/models/Event.model.js'
import Registration from '../../user/models/Registration.model.js'
import Payment      from '../../user/models/Payment.model.js'
import { successResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

// ═════════════════════════════════════════════════════════════
// GET ANALYTICS & REPORTS
//    Screen: Analytics & Reports
//    Shows: stat cards, pie chart (event categories),
//           line chart (users/organizers), bar chart (revenue)
//
//    GET /api/admin/analytics?months=7
// ═════════════════════════════════════════════════════════════
export const getAnalytics = asyncHandler(async (req, res) => {
  const months = Math.min(12, Math.max(3, Number(req.query.months) || 7))
  const now    = new Date()

  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonthEnd   = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59)

  // ── Summary stats (parallel) ──────────────────────────────
  const [
    totalUsers,
    totalOrganizers,
    totalEvents,
    lastMonthUsers,
    lastMonthOrganizers,
    lastMonthEvents,
    revenueResult,
    lastMonthRevResult,
  ] = await Promise.all([
    User.countDocuments({ isDeleted: { $ne: true } }),
    Organizer.countDocuments({ isDeleted: { $ne: true } }),
    Event.countDocuments({ status: { $in: ['published', 'completed'] } }),
    User.countDocuments({ createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } }),
    Organizer.countDocuments({ createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } }),
    Event.countDocuments({ status: { $in: ['published', 'completed'] }, createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } }),
    Payment.aggregate([{ $match: { paymentStatus: 'completed' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Payment.aggregate([{ $match: { paymentStatus: 'completed', createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
  ])

  const totalRevenue = revenueResult[0]?.total || 0
  const lastRevenue  = lastMonthRevResult[0]?.total || 0

  const pctChange = (current, prev) => {
    if (!prev) return current > 0 ? '+100%' : '0%'
    const diff = ((current - prev) / prev * 100).toFixed(1)
    return (diff > 0 ? '+' : '') + diff + '%'
  }

  const fmtRevenue = (v) => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`
    if (v >= 1_000)     return `$${(v / 1_000).toFixed(1)}K`
    return `$${v.toFixed(2)}`
  }

  // ── Events by category (pie chart) ───────────────────────
  const categoryPie = await Event.aggregate([
    { $match: { status: { $in: ['published', 'completed'] }, category: { $ne: null } } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 6 },
  ])

  // ── Monthly data for line & bar charts ───────────────────
  const monthLabels   = []
  const userLine      = []
  const organizerLine = []
  const revenueBar    = []

  for (let i = months - 1; i >= 0; i--) {
    const start = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const end   = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59)

    monthLabels.push(start.toLocaleString('en-US', { month: 'short' }))

    const [uc, oc, rev] = await Promise.all([
      User.countDocuments({ isDeleted: { $ne: true }, createdAt: { $gte: start, $lte: end } }),
      Organizer.countDocuments({ isDeleted: { $ne: true }, createdAt: { $gte: start, $lte: end } }),
      Payment.aggregate([
        { $match: { status: 'completed', createdAt: { $gte: start, $lte: end } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } },
      ]),
    ])

    userLine.push(uc)
    organizerLine.push(oc)
    revenueBar.push(rev[0]?.total || 0)
  }

  return successResponse(res, 200, 'Analytics fetched', {
    // Stat cards
    stats: {
      totalUsers     : { value: totalUsers,      change: pctChange(totalUsers,      lastMonthUsers)      },
      totalOrganizers: { value: totalOrganizers,  change: pctChange(totalOrganizers, lastMonthOrganizers)  },
      totalEvents    : { value: totalEvents,      change: pctChange(totalEvents,     lastMonthEvents)      },
      totalRevenue   : { value: totalRevenue, formatted: fmtRevenue(totalRevenue), change: pctChange(totalRevenue, lastRevenue) },
    },

    // Pie chart — Events by category
    categoryPieChart: categoryPie.map((c) => ({
      category: c._id,
      count   : c.count,
    })),

    // Line chart — Users & Organizers per month
    userOrgLineChart: {
      labels    : monthLabels,
      users     : userLine,
      organizers: organizerLine,
    },

    // Bar chart — Revenue per month
    revenueBarChart: {
      labels : monthLabels,
      revenue: revenueBar,
    },
  })
})