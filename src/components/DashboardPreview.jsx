import { motion } from "motion/react";
import { HiViewGrid, HiUsers, HiSpeakerphone, HiLightningBolt, HiChartBar, HiCog, HiChip } from "react-icons/hi";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
const menuItems = [
    { name: "Overview", icon: HiViewGrid },
    { name: "Leads", icon: HiUsers },
    { name: "Campaigns", icon: HiSpeakerphone },
    { name: "AI Agents", icon: HiChip },
    { name: "Automation", icon: HiLightningBolt },
    { name: "Analytics", icon: HiChartBar },
    { name: "Settings", icon: HiCog }
];

const stats = [
    { title: "Total Leads", value: "2,480" },
    { title: "Qualified Leads", value: "864" },
    { title: "Conversion Rate", value: "12.8%" }
];
const leadData = [
    { day: "Mon", leads: 120 },
    { day: "Tue", leads: 210 },
    { day: "Wed", leads: 180 },
    { day: "Thu", leads: 340 },
    { day: "Fri", leads: 290 },
    { day: "Sat", leads: 450 },
    { day: "Sun", leads: 580 }
];
function DashboardPreview() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-5xl mx-auto mt-16 rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-200/50 overflow-hidden text-left"
        >

            {/* Browser Header */}

            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">

                <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                </div>

                <p className="text-xs md:text-sm text-slate-500">
                    LeadOS — Dashboard
                </p>

                <span className="text-xs text-indigo-500">
                    Demo
                </span>

            </div>

            {/* Dashboard Body */}

            <div className="flex min-h-80">

                {/* Sidebar */}
                <aside className="hidden md:block w-52 shrink-0 bg-slate-50 border-r border-slate-200 p-4">

                    <h2 className="text-xl font-bold text-indigo-600 mb-8">
                        LeadOS
                    </h2>

                    <div className="flex flex-col gap-2">

                        {menuItems.map((item, index) => (

                            <div
                                key={item.name}
                                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${index === 0
                                    ? "bg-indigo-100 text-indigo-600 font-medium"
                                    : "text-slate-500"
                                    }`}
                            >

                                <item.icon className="text-lg" />

                                <span>{item.name}</span>

                            </div>

                        ))}

                    </div>

                </aside>

                {/* Main Dashboard Content */}
                <div className="flex-1 min-w-0 p-4 md:p-6">

                    <h2 className="text-lg md:text-2xl font-bold text-slate-900">
                        Dashboard Overview
                    </h2>

                    <p className="text-xs md:text-sm text-slate-500 mt-1">
                        Monitor your leads and AI workflows.
                    </p>

                    {/* Statistics Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">

                        {stats.map((stat) => (

                            <div
                                key={stat.title}
                                className="border border-slate-200 rounded-xl p-4"
                            >

                                <p className="text-xs text-slate-500">
                                    {stat.title}
                                </p>

                                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-2">
                                    {stat.value}
                                </h3>

                            </div>

                        ))}

                    </div>

                    {/* Lead Performance Chart */}
                    <div className="border border-slate-200 rounded-xl p-4 mt-6">

                        <h3 className="text-base font-semibold text-slate-900">
                            Lead Performance
                        </h3>

                        <p className="text-xs text-slate-500 mt-1">
                            Weekly lead generation overview
                        </p>

                        <div className="w-full h-56 mt-5">

                            <ResponsiveContainer width="100%" height="100%">

                                <AreaChart data={leadData}>

                                    <defs>
                                        <linearGradient
                                            id="leadGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#6366f1"
                                                stopOpacity={0.4}
                                            />

                                            <stop
                                                offset="95%"
                                                stopColor="#6366f1"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#e2e8f0"
                                    />

                                    <XAxis
                                        dataKey="day"
                                        fontSize={12}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <YAxis
                                        fontSize={12}
                                        axisLine={false}
                                        tickLine={false}
                                        width={40}
                                    />

                                    <Tooltip />

                                    <Area
                                        type="monotone"
                                        dataKey="leads"
                                        stroke="#6366f1"
                                        strokeWidth={3}
                                        fill="url(#leadGradient)"
                                    />

                                </AreaChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                    {/* AI Automation Status */}
                    <div className="mt-5 bg-indigo-50 border border-indigo-100 rounded-xl p-4">

                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-2">

                                <HiChip className="text-xl text-indigo-600" />

                                <h3 className="text-sm font-semibold text-indigo-700">
                                    AI Automation
                                </h3>

                            </div>

                            <span className="text-sm font-bold text-indigo-600">
                                78%
                            </span>

                        </div>

                        <div className="w-full h-2 bg-indigo-200 rounded-full mt-4 overflow-hidden">

                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "78%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5 }}
                                className="h-full bg-indigo-600 rounded-full"
                            />

                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Automated workflows completed
                        </p>

                    </div>

                </div>

            </div>

        </motion.div>
    );
}

export default DashboardPreview;