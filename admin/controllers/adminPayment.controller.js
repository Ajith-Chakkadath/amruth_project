import Payment      from '../../user/models/Payment.model.js'
import Registration from '../../user/models/Registration.model.js'
import { successResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

// ═════════════════════════════════════════════════════════════
// GET ALL TRANSACTIONS
//    Screen: Payment → Transactions table
//    Shows: Transaction ID | Person | Events | Amount
//
//    GET /api/admin/payments?search=&page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const getTransactions = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const matchQuery = { paymentStatus: 'completed' }

  const [payments, total, revenueAgg] = await Promise.all([
    Payment.find(matchQuery)
      .populate('userId', 'name email profileImage')
      .populate('eventId', 'title category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    Payment.countDocuments(matchQuery),

    Payment.aggregate([
      { $match: matchQuery },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]),
  ])

  let formatted = payments.map((p) => ({
    id: p._id,

    transactionId:
      p.paymentIntentId ||
      `TXN-${String(p._id).slice(-6).toUpperCase()}`,

    person: {
      id: p.userId?._id,
      name: p.userId?.name || 'Unknown',
      email: p.userId?.email || '',
      profileImage: p.userId?.profileImage || null,
    },

    event: p.eventId?.title || 'Unknown Event',
    category: p.eventId?.category || 'General',

    amount: p.total,
    amountAmt: `₹${(p.total || 0).toFixed(2)}`,

    paymentMethod: p.paymentMethod,
    status: p.paymentStatus,

    paidAt: p.updatedAt,
  }))

  // 🔍 SEARCH (in-memory)
  if (search?.trim()) {
    const s = search.trim().toLowerCase()
    formatted = formatted.filter(
      (t) =>
        t.person.name.toLowerCase().includes(s) ||
        t.event.toLowerCase().includes(s) ||
        t.transactionId.toLowerCase().includes(s)
    )
  }

  const totalRevenue = revenueAgg[0]?.total || 0

  const fmtRevenue = (v) => {
    if (v >= 1_000_000) return `₹${(v / 1_000_000).toFixed(1)}M`
    if (v >= 1_000) return `₹${(v / 1_000).toFixed(1)}K`
    return `₹${v.toFixed(2)}`
  }

  return successResponse(res, 200, 'Transactions fetched', {
    summary: {
      totalRevenue,
      totalRevenueAmt: fmtRevenue(totalRevenue),
      totalTransactions: total,
    },
    transactions: formatted,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: Number(page) * Number(limit) < total,
    },
  })
})