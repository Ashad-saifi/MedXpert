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
      bg: 'from-[#0f766e]/10 via-[#14b8a6]/5 to-[#2dd4bf]/10',
      text: 'text-[#0f766e]',
      border: 'border-[#cce5e1]/80',
      iconBg: 'bg-gradient-to-br from-[#0f766e] to-[#14b8a6]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#0f766e]/15',
    },
    emerald: {
      bg: 'from-[#0d9488]/10 via-[#2dd4bf]/5 to-[#99f6e4]/10',
      text: 'text-[#0d766e]',
      border: 'border-[#cce5e1]/80',
      iconBg: 'bg-gradient-to-br from-[#0d9488] to-[#2dd4bf]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#0d9488]/15',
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
      bg: 'from-[#115e59]/10 via-[#0f766e]/5 to-[#14b8a6]/10',
      text: 'text-[#115e59]',
      border: 'border-[#cce5e1]/80',
      iconBg: 'bg-gradient-to-br from-[#115e59] to-[#0f766e]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#115e59]/15',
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
      bg: 'from-[#14b8a6]/10 via-[#2dd4bf]/5 to-[#ccfbf1]/10',
      text: 'text-[#0f766e]',
      border: 'border-[#cce5e1]/80',
      iconBg: 'bg-gradient-to-br from-[#14b8a6] to-[#0f766e]',
      iconText: 'text-white',
      hoverShadow: 'hover:shadow-[#14b8a6]/15',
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