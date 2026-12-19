import User from "../../user/models/User.model.js";
import Organizer from "../../organizer/models/Organizer.model.js";
import Event from "../../organizer/models/Event.model.js";
import Registration from "../../user/models/Registration.model.js";
import Payment from "../../user/models/Payment.model.js";
import { successResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";

// ─────────────────────────────────────────────────────────────
// HELPER — get monthly counts for chart data
// ─────────────────────────────────────────────────────────────
const getMonthlyCounts = async (Model, dateField = "createdAt", months = 7, matchQuery = {}) => {
  const now = new Date();
  const firstMonth = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const rows = await Model.aggregate([
    { $match: { ...matchQuery, [dateField]: { $gte: firstMonth, $lt: nextMonth } } },
    { $group: { _id: { year: { $year: `$${dateField}` }, month: { $month: `$${dateField}` } }, count: { $sum: 1 } } },
  ]);
  const counts = new Map(rows.map((row) => [`${row._id.year}-${row._id.month}`, row.count]));
  return Array.from({ length: months }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - months + 1 + index, 1);
    return {
      month: start.toLocaleString("en-US", { month: "short" }),
      year: start.getFullYear(),
      count: counts.get(`${start.getFullYear()}-${start.getMonth() + 1}`) || 0,
    };
  });
};

const getMonthlyRevenue = async (months = 7) => {
  const now = new Date();
  const firstMonth = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const rows = await Payment.aggregate([
    { $match: { paymentStatus: "completed", createdAt: { $gte: firstMonth, $lt: nextMonth } } },
    { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, revenue: { $sum: "$total" } } },
  ]);
  const revenue = new Map(rows.map((row) => [`${row._id.year}-${row._id.month}`, row.revenue]));
  return Array.from({ length: months }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - months + 1 + index, 1);
    return {
      month: start.toLocaleString("en-US", { month: "short" }),
      year: start.getFullYear(),
      revenue: revenue.get(`${start.getFullYear()}-${start.getMonth() + 1}`) || 0,
    };
  });
};

// ═════════════════════════════════════════════════════════════
// 1. GET DASHBOARD
//    Screen: Dashboard — Quick Action cards + line/bar charts
//
//    GET /api/admin/dashboard
// ═════════════════════════════════════════════════════════════
export const getDashboard = asyncHandler(async (req, res) => {
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(
    now.getFullYear(),
    now.getMonth(),
    0,
    23,
    59,
    59,
  );

  // ── Quick Action counts (parallel) ───────────────────────
  const [
    totalUsers,
    totalOrganizers,
    totalEvents,
    lastMonthUsers,
    lastMonthOrganizers,
    lastMonthEvents,
    revenueResult,
    lastMonthRevenueResult,
  ] = await Promise.all([
    User.countDocuments({ isDeleted: { $ne: true } }),
    Organizer.countDocuments({ isDeleted: { $ne: true } }),
    Event.countDocuments({ status: { $in: ["published", "completed"] } }),

    User.countDocuments({ createdAt: { $gte: lastMonth, $lte: lastMonthEnd } }),
    Organizer.countDocuments({
      createdAt: { $gte: lastMonth, $lte: lastMonthEnd },
    }),
    Event.countDocuments({
      status: { $in: ["published", "completed"] },
      createdAt: { $gte: lastMonth, $lte: lastMonthEnd },
    }),

    Payment.aggregate([
      { $match: { paymentStatus: "completed" } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]),
    Payment.aggregate([
      {
        $match: {
          paymentStatus: "completed",
          createdAt: { $gte: lastMonth, $lte: lastMonthEnd },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$total" },
        },
      },
    ]),
  ]);

  const totalRevenue = revenueResult[0]?.total || 0;
  const lastRevenue = lastMonthRevenueResult[0]?.total || 0;

  // ── % change vs last month ────────────────────────────────
  const pctChange = (current, prev) => {
    if (!prev) return current > 0 ? "+100%" : "0%";
    const diff = (((current - prev) / prev) * 100).toFixed(1);
    return (diff > 0 ? "+" : "") + diff + "%";
  };

  // ── Chart data (7 months) ─────────────────────────────────
  const [userChart, revenueChart] = await Promise.all([
    getMonthlyCounts(User, "createdAt", 7, { isDeleted: { $ne: true } }),
    getMonthlyRevenue(7),
  ]);

  // ── Format revenue ────────────────────────────────────────
  const fmtRevenue = (v) => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
    if (v >= 1_000) return `$${(v / 1_000).toFixed(1)}K`;
    return `$${v.toFixed(2)}`;
  };

  return successResponse(res, 200, "Dashboard fetched", {
    // Quick Action cards
    quickActions: {
      totalUsers: {
        value: totalUsers,
        change: pctChange(totalUsers, lastMonthUsers),
      },
      totalOrganizers: {
        value: totalOrganizers,
        change: pctChange(totalOrganizers, lastMonthOrganizers),
      },
      totalEvents: {
        value: totalEvents,
        change: pctChange(totalEvents, lastMonthEvents),
      },
      totalRevenue: {
        value: totalRevenue,
        formatted: fmtRevenue(totalRevenue),
        change: pctChange(totalRevenue, lastRevenue),
      },
    },
    // Line chart — Total Users per month
    userGrowthChart: userChart,
    // Bar chart — Revenue per month
    revenueChart,
  });
});
