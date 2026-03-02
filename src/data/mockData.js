export const revenueData = [
  { month: "Jan", revenue: 52000, target: 55000, users: 8200 },
  { month: "Feb", revenue: 61000, target: 60000, users: 9100 },
  { month: "Mar", revenue: 57000, target: 65000, users: 8700 },
  { month: "Apr", revenue: 68000, target: 70000, users: 10200 },
  { month: "May", revenue: 74000, target: 75000, users: 11400 },
  { month: "Jun", revenue: 84320, target: 80000, users: 12847 },
];

export const trafficData = [
  { name: "Organic", value: 68, color: "#52b788" },
  { name: "Paid", value: 17, color: "#5b9bd5" },
  { name: "Referral", value: 10, color: "#e6a817" },
  { name: "Direct", value: 5, color: "#e05c4b" },
];

export const weeklyData = [
  { day: "Mon", sessions: 1200, conversions: 48 },
  { day: "Tue", sessions: 1800, conversions: 72 },
  { day: "Wed", sessions: 1400, conversions: 56 },
  { day: "Thu", sessions: 2100, conversions: 84 },
  { day: "Fri", sessions: 1900, conversions: 76 },
  { day: "Sat", sessions: 900, conversions: 32 },
  { day: "Sun", sessions: 700, conversions: 24 },
];

export const topSources = [
  { icon: "🔍", name: "Google Search", type: "organic", sessions: 5420, share: 44, change: 14, up: true },
  { icon: "📘", name: "Facebook Ads", type: "paid social", sessions: 2100, share: 17, change: 6, up: true },
  { icon: "🔗", name: "Referral Links", type: "partner sites", sessions: 1200, share: 10, change: 2, up: false },
  { icon: "✉️", name: "Email Campaign", type: "newsletter", sessions: 980, share: 8, change: 21, up: true },
  { icon: "🐦", name: "Twitter / X", type: "social organic", sessions: 620, share: 5, change: 5, up: false },
];

export const activities = [
  { color: "#52b788", title: "New subscription", sub: "Pro Plan", time: "2 min ago", user: "Riya Sharma", amount: "+$49", pos: true },
  { color: "#5b9bd5", title: "Plan upgrade", sub: "Basic → Business", time: "18 min ago", user: "Kunal Mehta", amount: "+$99", pos: true },
  { color: "#e6a817", title: "Trial started", sub: "14 day free", time: "1 hr ago", user: "Sneha Patel", amount: "Trial", pos: null },
  { color: "#e05c4b", title: "Subscription cancelled", sub: "Pro Plan", time: "3 hr ago", user: "Vikram Das", amount: "−$49", pos: false },
  { color: "#52b788", title: "New subscription", sub: "Business Plan", time: "5 hr ago", user: "Ananya Roy", amount: "+$99", pos: true },
  { color: "#5b9bd5", title: "Invoice paid", sub: "Annual plan", time: "8 hr ago", user: "Rahul Singh", amount: "+$588", pos: true },
];

export const customers = [
  { id: 1, name: "Riya Sharma", email: "riya@example.com", plan: "Pro", status: "Active", mrr: "$49", joined: "Jan 2025", avatar: "RS" },
  { id: 2, name: "Kunal Mehta", email: "kunal@example.com", plan: "Business", status: "Active", mrr: "$99", joined: "Feb 2025", avatar: "KM" },
  { id: 3, name: "Sneha Patel", email: "sneha@example.com", plan: "Trial", status: "Trial", mrr: "—", joined: "Jun 2025", avatar: "SP" },
  { id: 4, name: "Vikram Das", email: "vikram@example.com", plan: "Pro", status: "Churned", mrr: "$0", joined: "Mar 2025", avatar: "VD" },
  { id: 5, name: "Ananya Roy", email: "ananya@example.com", plan: "Business", status: "Active", mrr: "$99", joined: "Apr 2025", avatar: "AR" },
  { id: 6, name: "Rahul Singh", email: "rahul@example.com", plan: "Business", status: "Active", mrr: "$588/yr", joined: "Jan 2025", avatar: "RS" },
  { id: 7, name: "Priya Nair", email: "priya@example.com", plan: "Pro", status: "Active", mrr: "$49", joined: "May 2025", avatar: "PN" },
  { id: 8, name: "Amit Joshi", email: "amit@example.com", plan: "Basic", status: "Active", mrr: "$19", joined: "Jun 2025", avatar: "AJ" },
];

export const products = [
  { name: "Basic Plan", price: "$19/mo", subscribers: 234, mrr: "$4,446", growth: 8 },
  { name: "Pro Plan", price: "$49/mo", subscribers: 891, mrr: "$43,659", growth: 14 },
  { name: "Business Plan", price: "$99/mo", subscribers: 312, mrr: "$30,888", growth: 22 },
  { name: "Enterprise", price: "Custom", subscribers: 18, mrr: "$5,327", growth: 5 },
  { name: "Annual Pro", price: "$588/yr", subscribers: 97, mrr: "$4,753", growth: 31 },
];

export const reports = [
  { name: "Monthly Revenue Report", date: "Jun 1, 2025", type: "Revenue", status: "Ready", size: "2.4 MB" },
  { name: "User Cohort Analysis", date: "May 28, 2025", type: "Analytics", status: "Ready", size: "1.1 MB" },
  { name: "Churn Analysis Q2", date: "May 15, 2025", type: "Retention", status: "Ready", size: "890 KB" },
  { name: "Traffic Source Breakdown", date: "May 10, 2025", type: "Traffic", status: "Processing", size: "—" },
  { name: "Customer LTV Report", date: "Apr 30, 2025", type: "Revenue", status: "Ready", size: "3.2 MB" },
];