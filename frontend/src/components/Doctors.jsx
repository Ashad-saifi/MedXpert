import React, { useState, useEffect, useMemo } from 'react';

/**
 * Doctors Component
 * Fetches doctor profiles from the backend API and displays them as a
 * responsive card grid. Supports active filtering from Hero search parameters.
 */

const SearchIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const DoctorIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CardIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

export default function Doctors({ filterSpecialty = '', filterLocation = '', onClearFilter, onSelectDoctor }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchDoctors = async () => {
    try {
      const res = await fetch('/api/doctors');
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      if (Array.isArray(data)) {
        setDoctors(data);
      } else {
        setDoctors([]);
      }
      setLoading(false);
      setError(false);
    } catch (err) {
      setDoctors([]);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();

    // Setup real-time WebSocket listener for instant live updates
    let ws = null;
    let reconnectTimeout = null;

    const connectWebSocket = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsHost = (window.location.port === '5173' || window.location.port === '3000')
          ? `${window.location.hostname}:5000`
          : window.location.host;
        
        ws = new WebSocket(`${protocol}//${wsHost}`);

        ws.onopen = () => {
          ws.send(JSON.stringify({ type: 'register', role: 'public', userName: 'LandingVisitor' }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (
              data.type === 'db-sync' ||
              data.type === 'user-registered' ||
              data.entity === 'doctor' ||
              data.entity === 'dashboard'
            ) {
              fetchDoctors();
            }
          } catch (e) {
            // Ignore parse errors
          }
        };

        ws.onerror = () => {
          if (ws) ws.close();
        };

        ws.onclose = () => {
          reconnectTimeout = setTimeout(connectWebSocket, 5000);
        };
      } catch (err) {
        console.warn('Real-time sync connection:', err);
      }
    };

    connectWebSocket();

    return () => {
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      if (ws) {
        ws.onclose = null;
        ws.close();
      }
    };
  }, []);

  const handleBookDoctor = (e, doc) => {
    e.preventDefault();
    if (onSelectDoctor) {
      onSelectDoctor(doc);
    }
    const element = document.getElementById('contact');
    if (element) {
      const yOffset = -76;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  // Filter doctors based on hero search inputs
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchSpecialty = !filterSpecialty ||
        (doc.specialty && doc.specialty.toLowerCase().includes(filterSpecialty.toLowerCase()));
      
      const matchLocation = !filterLocation ||
        (doc.hospital && doc.hospital.toLowerCase().includes(filterLocation.toLowerCase())) ||
        (doc.location && doc.location.toLowerCase().includes(filterLocation.toLowerCase())) ||
        (filterLocation.toLowerCase().includes('online') && doc.isOnline !== false);

      return matchSpecialty && matchLocation;
    });
  }, [doctors, filterSpecialty, filterLocation]);

  const hasActiveFilter = Boolean(filterSpecialty || filterLocation);

  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 uppercase tracking-wider">
            Verified Medical Specialists
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Medical Professionals
          </h2>
          <div className="h-1 w-16 bg-[#ff6b2c] mx-auto rounded-full" />
          <p className="text-base sm:text-lg text-slate-600">
            View specialist profiles and book an available consultation when a suitable appointment is listed.
          </p>

          {/* Active Search / Filter Indicator */}
          {hasActiveFilter && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="text-xs text-slate-500 font-medium">Active Filter:</span>
              {filterSpecialty && (
                <span className="inline-flex items-center gap-1 bg-orange-50 text-[#ff6b2c] border border-orange-200 text-xs font-semibold px-3 py-1 rounded-full">
                  Specialty: {filterSpecialty}
                </span>
              )}
              {filterLocation && (
                <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">
                  Location: {filterLocation}
                </span>
              )}
              {onClearFilter && (
                <button
                  onClick={onClearFilter}
                  className="text-xs text-slate-600 hover:text-red-600 underline font-medium ml-1"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}

          {error && !hasActiveFilter && (
            <div className="inline-flex items-center gap-2 text-xs text-amber-800 bg-amber-50/90 border border-amber-200/80 rounded-md px-4 py-1.5 shadow-sm mt-2">
              <span className="w-2 h-2 rounded-sm bg-amber-500"></span>
              <span className="font-semibold">Offline Mode Active</span>
              <span className="text-amber-400">•</span>
              <span className="font-normal text-amber-700">Displaying verified specialist directory</span>
            </div>
          )}
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-pulse">
                <div className="aspect-[4/3] bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                  <div className="h-5 w-40 bg-slate-200 rounded" />
                  <div className="h-10 bg-slate-200 rounded-lg mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredDoctors.length === 0 ? (
          /* Empty Search Results / No Doctors in DB */
          <div className="text-center py-16 bg-slate-50 border border-slate-200/80 rounded-2xl p-8 max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-orange-100 text-[#ff6b2c] flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              {hasActiveFilter ? <SearchIcon /> : <DoctorIcon />}
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              {hasActiveFilter ? 'No doctors matched your criteria' : 'No Specialists Registered Yet'}
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              {hasActiveFilter
                ? 'Try adjusting your specialty or location filter to see more available specialists.'
                : 'When certified medical doctors register or are onboarded by the hospital admin, their profiles will automatically appear here in real-time.'}
            </p>
            {hasActiveFilter && onClearFilter && (
              <button
                onClick={onClearFilter}
                className="bg-[#ff6b2c] hover:bg-[#f25a1b] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all"
              >
                Reset Search Filters
              </button>
            )}
          </div>
        ) : (
          /* Doctors Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredDoctors.slice(0, 8).map((doc) => {
              const imageSrc = doc.profileImage || doc.image || null;

              const isOffline = doc.availability === 'Offline' || doc.status === 'Offline' || doc.isOnline === false;

              return (
                <div
                  key={doc.name || doc._id}
                  className={`bg-white border rounded-2xl overflow-hidden shadow-sm transition-all duration-300 group flex flex-col justify-between ${
                    isOffline
                      ? 'border-slate-200 opacity-80'
                      : 'border-slate-200/90 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1'
                  }`}
                >
                  <div>
                    {/* Doctor portrait photo */}
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={doc.name}
                          className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#405e56] flex items-center justify-center">
                          <span className="text-4xl text-white/90 font-bold">
                            {doc.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                      )}
                      
                      {/* Availability Badge */}
                      {isOffline ? (
                        <div className="absolute top-3 left-3 bg-red-50/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-red-700 border border-red-200/60 shadow-sm flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-sm bg-red-500"></span>
                          <span>Offline</span>
                        </div>
                      ) : (
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-emerald-700 border border-emerald-200/60 shadow-sm flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-sm bg-emerald-500"></span>
                          <span>Available</span>
                        </div>
                      )}

                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-3">
                      <div>
                        <span className="text-xs font-bold text-[#ff6b2c] tracking-wide uppercase">
                          {doc.specialty}
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mt-0.5">
                          {doc.name}
                        </h4>
                      </div>

                      <div className="text-xs text-slate-500 space-y-1.5 border-t border-slate-100 pt-3">
                        <div className="flex items-center space-x-2">
                          <BriefcaseIcon className="text-slate-400" />
                          <span>{doc.exp || doc.experience || '10+ yrs'} Experience</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <LocationIcon className="text-slate-400" />
                          <span className="truncate">{doc.hospital || doc.location || 'City Medical Center'}</span>
                        </div>
                        {doc.fee && (
                          <div className="flex items-center space-x-2 font-semibold text-slate-700">
                            <CardIcon className="text-slate-400" />
                            <span>Fee: {doc.fee}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Button */}
                  <div className="p-5 pt-0">
                    <button
                      onClick={(e) => {
                        if (isOffline) {
                          e.preventDefault();
                          alert(`Dr. ${doc.name} is currently Offline and unavailable for appointment booking.`);
                          return;
                        }
                        handleBookDoctor(e, doc);
                      }}
                      disabled={isOffline}
                      className={`w-full text-xs font-semibold py-2.5 rounded-lg shadow transition-colors duration-200 flex items-center justify-center gap-1.5 ${
                        isOffline
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed hover:bg-slate-200'
                          : 'bg-[#071120] hover:bg-[#ff6b2c] text-white'
                      }`}
                    >
                      {isOffline ? (
                        <span>Offline (Unavailable)</span>
                      ) : (
                        <>
                          <span>Book Consultation</span>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
