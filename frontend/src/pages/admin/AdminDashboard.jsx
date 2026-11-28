import React, { useState, useEffect } from 'react';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import LoadingSpinner from '../../components/admin/LoadingSpinner.jsx';
import Icon from '../../components/Icon.jsx';
import { apiFetch } from '../../utils/apiClient.js';

/**
 * AdminDashboard Component
 * Top-level real-time administrative intelligence and monitoring center.
 * Enhanced with vibrant colors and gradients for better visual appeal.
 */
export default function AdminDashboard({ onNavigate, syncTrigger }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState('7D'); // 7D, 30D, 6M, 1Y
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await apiFetch('/api/admin/dashboard');
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to fetch dashboard intelligence');
      }
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [syncTrigger]);

  if (loading) return <LoadingSpinner message="Aggregating hospital metrics and real-time activity..." />;

  if (error) {
    return (
      <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-2xl text-rose-700 text-sm shadow-lg">
        <p className="font-bold">Error loading dashboard</p>
        <p>{error}</p>
        <button onClick={fetchDashboard} className="mt-3 px-4 py-1.5 bg-gradient-to-r from-rose-600 to-rose-700 text-white text-xs font-bold rounded-xl shadow-lg hover:from-rose-700 hover:to-rose-800 transition-all">
          Retry
        </button>
      </div>
    );
  }

  const { stats, analytics, recentAppointments, recentLogs } = data || {};

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      {/* Decorative Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/10 via-transparent to-cyan-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-emerald-400/10 via-transparent to-teal-400/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-indigo-400/10 via-transparent to-purple-400/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-br from-amber-400/10 via-transparent to-orange-400/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Header with Gradient Title */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-[#40534e] via-[#587a72] to-[#b96f50] bg-clip-text text-transparent">
            Administrative Intelligence
          </h1>
          <p className="text-sm text-slate-500 mt-1">Real-time hospital operations & patient analytics command center</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-emerald-700">Live</span>
          </div>
          <button
            onClick={() => setSyncTrigger(prev => prev + 1)}
            className="px-4 py-2 bg-gradient-to-r from-[#587a72] to-[#718e84] text-white text-xs font-bold rounded-xl shadow-lg hover:from-[#405e56] hover:to-[#587a72] transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Stats Cards Row - Enhanced with Gradients */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Registered Patients"
          value={stats?.totalPatients?.value !== undefined ? stats.totalPatients.value.toLocaleString() : '0'}
          subtext={`${stats?.totalPatients?.newThisMonth ?? 0} new admissions this month`}
          icon="users"
          color="blue"
        />
        <StatCard
          title="Clinical Doctors"
          value={stats?.totalDoctors?.value ?? 0}
          subtext={`${stats?.totalDoctors?.active ?? 0} active · ${stats?.totalDoctors?.pending ?? 0} pending verification`}
          icon="doctor"
          color="emerald"
        />
        <StatCard
          title="Today's Appointments"
          value={stats?.appointments?.today ?? 0}
          subtext={`${stats?.appointments?.upcoming ?? 0} upcoming · ${stats?.appointments?.completed ?? 0} completed`}
          icon="calendar"
          color="indigo"
        />
        <StatCard
          title="EHR Medical Records"
          value={stats?.medicalRecords?.total ?? 0}
          subtext={`${stats?.medicalRecords?.recentlyUploaded ?? 0} diagnostic records`}
          icon="records"
          color="cyan"
        />
      </div>

      {/* Analytics Charts & Donut Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area - Enhanced */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/80 shadow-xl flex flex-col justify-between relative overflow-hidden">
          {/* Decorative top border gradient */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 relative z-10">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-sans">Appointment & Patient Trajectory</h2>
              <p className="text-xs text-slate-500">Consultation volume and registration distribution</p>
            </div>
            <div className="flex items-center gap-1 bg-gradient-to-r from-slate-100 to-slate-200 p-1 rounded-xl border border-slate-200/50">
              {['7D', '30D', '6M', '1Y'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                    timeFilter === filter 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Bar / Height Visualization - Enhanced Colors */}
          <div className="h-56 flex items-end justify-between gap-2 pt-6 border-b border-slate-100 pb-4 relative z-10">
            {(timeFilter === '7D' ? analytics?.daily : analytics?.monthly)?.map((item, idx) => {
              const maxVal = 50;
              const apptHeight = Math.min(100, Math.round((item.appointments / (timeFilter === '7D' ? 50 : 800)) * 100));
              const patHeight = Math.min(100, Math.round((item.patients / (timeFilter === '7D' ? 40 : 500)) * 100));

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full max-w-[32px] flex items-end justify-center gap-1 h-full">
                    {/* Appointments Bar - Gradient */}
                    <div
                      style={{ height: `${apptHeight}%` }}
                      className="w-1/2 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-md group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-blue-500 transition-all relative shadow-lg"
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg">
                        {item.appointments}
                      </span>
                    </div>
                    {/* Patients Bar - Gradient */}
                    <div
                      style={{ height: `${patHeight}%` }}
                      className="w-1/2 bg-gradient-to-t from-cyan-400 via-cyan-500 to-teal-400 rounded-t-md group-hover:from-cyan-500 group-hover:via-teal-500 group-hover:to-teal-400 transition-all relative shadow-lg"
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg">
                        {item.patients}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 text-xs font-semibold text-slate-600 relative z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-gradient-to-r from-blue-600 to-blue-400"></span>
              <span>Appointments</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-gradient-to-r from-cyan-400 to-teal-400"></span>
              <span>New Patients</span>
            </div>
          </div>
        </div>

        {/* Appointment Status Donut Breakdown - Enhanced */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/80 shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"></div>
          
          <div className="relative z-10">
            <h2 className="text-base font-bold text-slate-900">Appointment Status</h2>
            <p className="text-xs text-slate-500">Live operational consultation outcomes</p>
          </div>

          <div className="my-6 flex flex-col items-center relative z-10">
            {/* Visual Circular Representation - Enhanced */}
            <div className="relative w-36 h-36 rounded-full border-8 border-slate-100 flex items-center justify-center bg-gradient-to-tr from-emerald-50 via-blue-50 to-amber-50 shadow-inner shadow-lg">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-100/50 via-transparent to-amber-100/50"></div>
              <div className="text-center relative z-10">
                <span className="text-2xl font-black bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent font-sans">
                  {stats?.appointments?.total ?? 0}
                </span>
                <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs relative z-10">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg"></span>
                <span className="font-semibold text-slate-700">Completed</span>
              </div>
              <span className="font-bold text-slate-900">{analytics?.statusDistribution?.completed ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg"></span>
                <span className="font-semibold text-slate-700">Confirmed / Upcoming</span>
              </div>
              <span className="font-bold text-slate-900">{analytics?.statusDistribution?.confirmed ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg"></span>
                <span className="font-semibold text-slate-700">Pending Review</span>
              </div>
              <span className="font-bold text-slate-900">{analytics?.statusDistribution?.pending ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 shadow-lg"></span>
                <span className="font-semibold text-slate-700">Cancelled</span>
              </div>
              <span className="font-bold text-slate-900">{analytics?.statusDistribution?.cancelled ?? 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Appointments & Live Activity Log Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Appointments Table - Enhanced */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between relative z-10">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Appointments</h2>
              <p className="text-xs text-slate-500">Latest scheduled patient-doctor sessions</p>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('appointments')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              View All
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left text-xs">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100 text-slate-600 font-bold border-b border-slate-100 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-5 py-3">ID</th>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-5 py-3">Doctor</th>
                  <th className="px-5 py-3">Schedule</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(recentAppointments || []).map((appt) => (
                  <tr key={appt.id || appt._id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800 font-mono">{appt.id}</td>
                    <td className="px-5 py-3.5 font-semibold text-slate-900">{appt.patientName}</td>
                    <td className="px-5 py-3.5 text-slate-600">{appt.doctorName}</td>
                    <td className="px-5 py-3.5 text-slate-500 font-medium">
                      {appt.date} · {appt.time}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-700 px-2 py-1 rounded-full bg-slate-100">
                        {appt.type?.includes('Video') ? '📹' : '🏥'} {appt.type || 'Video'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={appt.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-time Security Activity Feed - Enhanced */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-pink-500 to-red-500"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Security Audit Trail</h2>
              <span className="text-[10px] font-bold text-emerald-600 bg-gradient-to-r from-emerald-50 to-teal-50 px-2 py-0.5 rounded-full border border-emerald-100">
                Live Audit
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {(recentLogs || []).map((log, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-slate-50 hover:to-blue-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center shrink-0 text-xs shadow-lg">
                    <Icon name="lock" className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 truncate">{log.action}</p>
                    <p className="text-[11px] text-slate-500">
                      by <span className="font-semibold text-slate-700">{log.user}</span> · {log.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate && onNavigate('security')}
            className="w-full mt-4 py-2.5 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all relative z-10 flex items-center justify-center gap-2"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Open Full Audit Trail
          </button>
        </div>
      </div>
    </div>
  );
}