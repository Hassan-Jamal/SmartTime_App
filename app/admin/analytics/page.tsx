"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Package,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  LineChart,
  Line,
  ComposedChart,
} from "recharts"

interface AnalyticsData {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  avgOrderValue: number
  conversionRate: number
  returningCustomers: number
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData>({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    avgOrderValue: 0,
    conversionRate: 3.2,
    returningCustomers: 24,
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("7d")

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    try {
      const ordersRes = await fetch("/api/orders")
      const orders = await ordersRes.json()

      const totalRevenue = orders.reduce((sum: number, o: any) => sum + (o.total_price || 0), 0)
      const uniqueCustomers = new Set(orders.map((o: any) => o.email)).size

      setData({
        totalRevenue,
        totalOrders: orders.length,
        totalCustomers: uniqueCustomers,
        avgOrderValue: orders.length > 0 ? totalRevenue / orders.length : 0,
        conversionRate: 3.2,
        returningCustomers: Math.floor(uniqueCustomers * 0.35),
      })
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  // Sample data for charts
  const revenueData = [
    { date: "Mon", revenue: 45000, orders: 12, visitors: 450 },
    { date: "Tue", revenue: 52000, orders: 15, visitors: 520 },
    { date: "Wed", revenue: 48000, orders: 14, visitors: 480 },
    { date: "Thu", revenue: 61000, orders: 18, visitors: 610 },
    { date: "Fri", revenue: 55000, orders: 16, visitors: 550 },
    { date: "Sat", revenue: 67000, orders: 20, visitors: 720 },
    { date: "Sun", revenue: 42000, orders: 11, visitors: 380 },
  ]

  const categoryPerformance = [
    { name: "Fitness", sales: 45000, growth: 12.5 },
    { name: "Luxury", sales: 82000, growth: 23.1 },
    { name: "Sports", sales: 36000, growth: 8.7 },
    { name: "Classic", sales: 28000, growth: -2.3 },
    { name: "Kids", sales: 15000, growth: 45.2 },
  ]

  const hourlyTraffic = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    visitors: Math.floor(Math.random() * 100 + 20),
    orders: Math.floor(Math.random() * 10),
  }))

  const conversionFunnel = [
    { stage: "Visitors", value: 10000, color: "#3b82f6" },
    { stage: "Product Views", value: 6500, color: "#8b5cf6" },
    { stage: "Add to Cart", value: 2800, color: "#c9a227" },
    { stage: "Checkout", value: 1200, color: "#f59e0b" },
    { stage: "Purchase", value: 320, color: "#10b981" },
  ]

  const trafficSources = [
    { name: "Direct", value: 35, color: "#3b82f6" },
    { name: "Organic Search", value: 28, color: "#10b981" },
    { name: "Social Media", value: 22, color: "#8b5cf6" },
    { name: "Referral", value: 10, color: "#f59e0b" },
    { name: "Email", value: 5, color: "#ef4444" },
  ]

  const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your store performance</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-1">
          {["24h", "7d", "30d", "90d"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { title: "Revenue", value: `Rs. ${data.totalRevenue.toLocaleString()}`, change: "+12.5%", trend: "up", icon: DollarSign },
          { title: "Orders", value: data.totalOrders, change: "+8.2%", trend: "up", icon: ShoppingCart },
          { title: "Customers", value: data.totalCustomers, change: "+15.3%", trend: "up", icon: Users },
          { title: "Avg Order", value: `Rs. ${Math.round(data.avgOrderValue).toLocaleString()}`, change: "+3.1%", trend: "up", icon: Package },
          { title: "Conversion", value: `${data.conversionRate}%`, change: "-0.5%", trend: "down", icon: TrendingUp },
          { title: "Returning", value: `${data.returningCustomers}%`, change: "+5.2%", trend: "up", icon: Users },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-card rounded-xl border border-border p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <metric.icon className="w-5 h-5 text-muted-foreground" />
              <span className={`text-xs flex items-center gap-0.5 ${metric.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
                {metric.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {metric.change}
              </span>
            </div>
            <p className="text-xl font-bold text-foreground">{metric.value}</p>
            <p className="text-xs text-muted-foreground">{metric.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Orders Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border p-6 lg:col-span-2"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Revenue & Orders Trend</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c9a227" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#c9a227" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                <YAxis yAxisId="left" stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
                <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#c9a227"
                  strokeWidth={2}
                  fill="url(#colorRev)"
                />
                <Bar yAxisId="right" dataKey="orders" name="Orders" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Traffic Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Traffic Sources</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                >
                  {trafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {trafficSources.map((source) => (
              <div key={source.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                  <span className="text-sm text-foreground">{source.name}</span>
                </div>
                <span className="text-sm font-medium text-foreground">{source.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Category Performance & Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Category Performance</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
                <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`Rs. ${value.toLocaleString()}`, "Sales"]}
                />
                <Bar dataKey="sales" fill="#c9a227" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Conversion Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Conversion Funnel</h3>
          <div className="space-y-4">
            {conversionFunnel.map((stage, index) => {
              const percentage = (stage.value / conversionFunnel[0].value) * 100
              return (
                <div key={stage.stage}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-foreground">{stage.stage}</span>
                    <span className="text-sm text-muted-foreground">{stage.value.toLocaleString()} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div className="h-8 bg-secondary rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                      className="h-full rounded-lg"
                      style={{ backgroundColor: stage.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Hourly Traffic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-card rounded-2xl border border-border p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-6">Hourly Traffic Pattern</h3>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyTraffic}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="hour" stroke="#9ca3af" fontSize={10} interval={2} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#colorVisitors)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}

