import React from 'react';
import Icon from '../Icon.jsx';

/**
 * StatCard Component
 * Displays key healthcare administrative KPIs with trends and icons.
 * Enhanced with vibrant gradients and visual appeal.
 */
export default function StatCard({ title, value, subtext, icon, trend, trendType = 'up', color = 'blue' }) {
  const colorMap = {
    blue: {
      bg: 'from-[#587a72]/10 via-[#91aaa1]/5 to-[#7f9b91]/10',
      text: 'text-[#587a72]',
      border: 'border-[#ccd7cf]/80',
      iconBg: 'bg-gradient-to-br from-[#587a72] to-[#7f9b91]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#587a72]/15',
    },
    emerald: {
      bg: 'from-[#718a67]/10 via-[#91a584]/5 to-[#a1ad8e]/10',
      text: 'text-[#68785d]',
      border: 'border-[#d0d6c5]/80',
      iconBg: 'bg-gradient-to-br from-[#718a67] to-[#91a584]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#718a67]/15',
    },
    amber: {
      bg: 'from-amber-500/10 via-amber-500/5 to-orange-500/10',
      text: 'text-amber-600',
      border: 'border-amber-200/50',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-amber-500/20',
    },
    indigo: {
      bg: 'from-[#b96f50]/10 via-[#c98a69]/5 to-[#d0a17f]/10',
      text: 'text-[#a96146]',
      border: 'border-[#dfcbbd]/80',
      iconBg: 'bg-gradient-to-br from-[#b96f50] to-[#c98a69]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#b96f50]/15',
    },
    rose: {
      bg: 'from-rose-500/10 via-rose-500/5 to-pink-500/10',
      text: 'text-rose-600',
      border: 'border-rose-200/50',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-500',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-rose-500/20',
    },
    cyan: {
      bg: 'from-cyan-500/10 via-cyan-500/5 to-teal-500/10',
      text: 'text-cyan-600',
      border: 'border-cyan-200/50',
      iconBg: 'bg-gradient-to-br from-cyan-500 to-teal-500',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-cyan-500/20',
    },
  };

  const selectedColor = colorMap[color] || colorMap.blue;

  return (
    <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl p-5 border transition-all duration-300 hover:shadow-xl ${selectedColor.border} ${selectedColor.hoverShadow} flex flex-col justify-between group overflow-hidden`}>
      {/* Decorative gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${selectedColor.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${selectedColor.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      
      <div className="flex items-center justify-between relative z-10">
        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase group-hover:text-slate-700 transition-colors">{title}</span>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 border-white/50 shadow-lg text-xl ${selectedColor.iconBg} ${selectedColor.iconText}`}>
          {icon?.includes?.('<') ? icon : <Icon name={icon} className="w-6 h-6" />}
        </div>
      </div>
      <div className="mt-3 flex items-baseline justify-between relative z-10">
        <span className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans tracking-tight group-hover:text-slate-900 transition-colors">{value}</span>
        {trend && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full transition-all ${
            trendType === 'up' 
              ? 'text-emerald-700 bg-emerald-50/80 group-hover:bg-emerald-100/80' 
              : 'text-rose-700 bg-rose-50/80 group-hover:bg-rose-100/80'
          }`}>
            {trendType === 'up' ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      {subtext && (
        <div className="mt-2 text-xs text-slate-500 flex items-center gap-1 border-t border-slate-100/50 pt-2 relative z-10 group-hover:text-slate-600 transition-colors">
          {subtext}
        </div>
      )}
    </div>
  );
}