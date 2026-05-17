import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../lib/i18n';
import { LayoutDashboard, Users, Car, Calendar, Settings, Bell, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function AdminPanel() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Bookings', value: '1,248', change: '+12%', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Drivers', value: '45', change: '+5%', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Revenue (MTD)', value: '€34,500', change: '+18%', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Requests', value: '12', change: '-2%', color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const recentBookings = [
    { id: 'B-1042', client: 'Jean Dupont', driver: 'Marc Dubois', type: 'Premium', status: 'Upcoming', date: 'Aug 15, 14:30', amount: '€85.00' },
    { id: 'B-1041', client: 'Marie Curie', driver: 'Unassigned', type: 'Standard', status: 'Pending', date: 'Aug 15, 16:00', amount: '€45.00' },
    { id: 'B-1040', client: 'Paul Valéry', driver: 'Luc Martin', type: 'Chauffeur', status: 'In Progress', date: 'Aug 14, 09:00', amount: '€350.00' },
    { id: 'B-1039', client: 'Sophie Marceau', driver: 'Emma Blanc', type: 'Premium', status: 'Completed', date: 'Aug 13, 20:00', amount: '€120.00' },
  ];

  return (
    <div className="min-h-screen bg-zinc-100 flex font-sans">
      <Seo
        title="Admin | Optimum Drive"
        description="Zone d’administration Optimum Drive."
        pathname="/admin"
        robots="noindex,nofollow"
        includeDefaultLocalSchema={false}
      />

      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 text-white flex flex-col fixed h-full z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <Car size={20} className="text-black" />
          </div>
          <span className="font-bold text-xl tracking-tight">Admin<span className="text-amber-500">Panel</span></span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-8">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'bookings', icon: Calendar, label: 'Bookings' },
            { id: 'users', icon: Users, label: 'Clients & Drivers' },
            { id: 'fleet', icon: Car, label: 'Fleet Management' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === item.id ? 'bg-amber-500 text-black font-semibold' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-zinc-800 text-zinc-300 rounded-xl hover:bg-zinc-700 transition-colors"
          >
            Exit Admin
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Dashboard Overview</h1>
            <p className="text-zinc-500 mt-1">Optimum Drive Riviera Operations</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search bookings, clients..."
                className="pl-10 pr-4 py-2 rounded-xl border border-zinc-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 w-64"
              />
            </div>
            <button className="p-2 bg-white border border-zinc-200 rounded-xl text-zinc-600 hover:bg-zinc-50 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-10 h-10 bg-zinc-200 rounded-xl border border-zinc-300 overflow-hidden">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=f59e0b&color=fff" alt="Admin" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <LayoutDashboard size={24} />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-zinc-500 text-sm font-medium mb-1">{stat.label}</h3>
              <p className="text-3xl font-bold text-zinc-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-zinc-200 flex justify-between items-center bg-zinc-50/50">
            <h2 className="text-xl font-bold text-zinc-900">Recent Bookings</h2>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-600 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50">
              <Filter size={16} />
              Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 text-zinc-500 text-sm uppercase tracking-wider">
                  <th className="p-4 font-medium border-b border-zinc-200">ID</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Client</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Driver</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Type</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Date & Time</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Amount</th>
                  <th className="p-4 font-medium border-b border-zinc-200">Status</th>
                  <th className="p-4 font-medium border-b border-zinc-200 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {recentBookings.map((booking, i) => (
                  <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="p-4 text-sm font-medium text-zinc-900">{booking.id}</td>
                    <td className="p-4 text-sm text-zinc-600">{booking.client}</td>
                    <td className="p-4 text-sm text-zinc-600">
                      {booking.driver === 'Unassigned' ? (
                        <span className="text-amber-600 font-medium">Unassigned</span>
                      ) : (
                        booking.driver
                      )}
                    </td>
                    <td className="p-4 text-sm text-zinc-600">{booking.type}</td>
                    <td className="p-4 text-sm text-zinc-600">{booking.date}</td>
                    <td className="p-4 text-sm font-medium text-zinc-900">{booking.amount}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        booking.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                        booking.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-zinc-100 text-zinc-800'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-zinc-200 bg-zinc-50/50 text-center">
            <button className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
              View All Bookings
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
