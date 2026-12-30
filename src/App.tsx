import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import { RoleProvider } from '@/contexts/RoleContext';
import { CampusProvider } from '@/contexts/CampusContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { RequireAuth } from '@/components/common/RequireAuth';
import MainLayout from '@/components/layout/MainLayout';
import SplashScreen from '@/components/common/SplashScreen';
import { GoogleMapsProvider } from '@/components/maps';
import GlobalTracker from '@/components/common/GlobalTracker';
import LiveTaskNotification from '@/components/common/LiveTaskNotification';
import routes from './routes';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminTasks from './pages/admin/Tasks';
import AdminVerifications from './pages/admin/Verifications';
import AdminAnalytics from './pages/admin/Analytics';
import AdminUserProfile from './pages/admin/UserProfile';
import AdminSiteVisitors from './pages/admin/SiteVisitors';

// Public paths that don't need authentication
const PUBLIC_PATHS = [
  '/',
  '/login',
  '/signup',
  '/signup/bondhu',
  '/register/bondhu',
  '/forgot-password',
  '/reset-password',
  '/auth/callback',
  '/terms-of-service',
  '/privacy-policy',
  '/delete-account',
  '/child-safety-standards',
  '/child-safety',
  '/404',
];

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [hasShownSplash, setHasShownSplash] = useState(false);

  useEffect(() => {
    const splashShown = sessionStorage.getItem('splashShown');
    if (splashShown === 'true') {
      setShowSplash(false);
      setHasShownSplash(true);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setHasShownSplash(true);
    sessionStorage.setItem('splashShown', 'true');
  };

  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <GlobalTracker />
          <RoleProvider>
            <CampusProvider>
            <GoogleMapsProvider>
              <Toaster position="top-center" richColors closeButton />
              <LiveTaskNotification />

              {/* Splash screen — shown only once per session */}
              {showSplash && !hasShownSplash && (
                <SplashScreen onComplete={handleSplashComplete} duration={3000} />
              )}

              <Routes>
                {/* ── Admin routes — own full-screen layout, no Header/Footer ── */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route path="dashboard"     element={<AdminDashboard />} />
                  <Route path="users"         element={<AdminUsers />} />
                  <Route path="tasks"         element={<AdminTasks />} />
                  <Route path="verifications" element={<AdminVerifications />} />
                  <Route path="analytics"     element={<AdminAnalytics />} />
                  <Route path="site-visitors" element={<AdminSiteVisitors />} />
                  <Route path="users/:userId" element={<AdminUserProfile />} />
                  <Route index element={<Navigate to="dashboard" replace />} />
                </Route>

                {/* ── Regular app routes — MainLayout with Header/Footer ── */}
                <Route
                  path="/*"
                  element={
                    <MainLayout>
                      <RequireAuth whiteList={PUBLIC_PATHS}>
                        <Routes>
                          {routes.map((route) => (
                            <Route
                              key={route.path}
                              path={route.path}
                              element={route.element}
                            />
                          ))}
                          {/* Catch-all: redirect unknown paths to home */}
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </RequireAuth>
                    </MainLayout>
                  }
                />
              </Routes>
            </GoogleMapsProvider>
            </CampusProvider>
          </RoleProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
