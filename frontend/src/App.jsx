import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsConditions from './pages/TermsConditions.jsx';

/**
 * App Root Component
 * Coordinates routing between Public Landing Page, Admin Portal, and MedXpert Application Portals.
 */
export default function App() {
  const [currentRoute, setCurrentRoute] = useState(() => {
    const hash = window.location.hash;
    const path = window.location.pathname;
    if (hash.includes('admin/login') || path === '/admin/login') return 'admin-login';
    if (hash.includes('admin') || path.startsWith('/admin')) return 'admin-portal';
    if (hash.includes('privacy') || path === '/privacy') return 'privacy';
    if (hash.includes('terms') || path === '/terms') return 'terms';
    if (path !== '/' && path !== '') return 'not-found';
    if (hash.includes('patient') || hash.includes('doctor')) {
      window.location.href = '/medxpert.html';
      return 'landing';
    }
    return 'landing';
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;
      if (hash.includes('admin/login') || path === '/admin/login') {
        setCurrentRoute('admin-login');
      } else if (hash.includes('admin') || path.startsWith('/admin')) {
        setCurrentRoute('admin-portal');
      } else if (hash.includes('privacy') || path === '/privacy') {
        setCurrentRoute('privacy');
      } else if (hash.includes('terms') || path === '/terms') {
        setCurrentRoute('terms');
      } else if (path !== '/' && path !== '' && !hash) {
        setCurrentRoute('not-found');
      } else if (hash.includes('patient') || hash.includes('doctor') || hash.includes('login')) {
        window.location.href = '/medxpert.html';
      } else {
        setCurrentRoute('landing');
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const titles = {
      landing: 'MedXpert | Specialists and Appointments',
      'admin-login': 'Admin Login | MedXpert',
      'admin-portal': 'Admin Dashboard | MedXpert',
      privacy: 'Privacy Policy | MedXpert',
      terms: 'Terms and Conditions | MedXpert',
      'not-found': 'Page Not Found | MedXpert',
    };
    const descriptions = {
      landing: 'Find medical specialists and book in-clinic or video consultations with MedXpert.',
      privacy: 'Read how MedXpert collects, uses, and protects personal and health information.',
      terms: 'Review the terms that govern use of the MedXpert platform.',
      'not-found': 'The requested MedXpert page could not be found.',
    };

    document.title = titles[currentRoute] || titles.landing;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', descriptions[currentRoute] || descriptions.landing);
  }, [currentRoute]);

  if (currentRoute === 'admin-login') {
    return (
      <AdminLogin
        onLoginSuccess={() => {
          window.location.hash = '#/admin/dashboard';
          setCurrentRoute('admin-portal');
        }}
      />
    );
  }

  if (currentRoute === 'admin-portal') {
    return (
      <AdminLayout
        onLogout={() => {
          window.location.hash = '#/admin/login';
          setCurrentRoute('admin-login');
        }}
      />
    );
  }

  if (currentRoute === 'privacy') return <PrivacyPolicy />;
  if (currentRoute === 'terms') return <TermsConditions />;
  if (currentRoute === 'not-found') {
    return (
      <main className="min-h-screen bg-[#f7f8f4] flex items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <p className="text-sm font-bold text-[#405e56]">404</p>
          <h1 className="mt-2 text-3xl font-bold text-[#23352f]">Page not found</h1>
          <p className="mt-3 text-[#65716d]">The page you requested does not exist or has moved.</p>
          <button
            type="button"
            onClick={() => {
              window.history.pushState({}, '', '/');
              window.location.reload();
            }}
            className="mt-6 bg-[#405e56] hover:bg-[#344e47] text-white px-5 py-2.5 rounded-md text-sm font-bold"
          >
            Back to homepage
          </button>
        </div>
      </main>
    );
  }

  return <LandingPage />;
}
