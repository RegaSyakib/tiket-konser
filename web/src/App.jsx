import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ConcertDetailPage from './pages/ConcertDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CustomerChatWidget from './components/CustomerChatWidget';

function MainApp() {
  const { user } = useAuth();
  
  // Default to 'admin-dashboard' if logged in as ADMIN, 'home' for CUSTOMER, or 'landing' for guest
  const getInitialPage = () => {
    if (!user) return 'landing';
    if (user.role === 'ADMIN') return 'admin-dashboard';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [navState, setNavState] = useState(null);
  const [selectedConcertId, setSelectedConcertId] = useState(null);
  const [checkoutData, setCheckoutData] = useState(null);
  const [activeOrderData, setActiveOrderData] = useState(null);

  React.useEffect(() => {
    if (user?.role === 'ADMIN') {
      setCurrentPage('admin-dashboard');
    } else if (!user) {
      setCurrentPage((prev) => (prev === 'login' || prev === 'register' ? prev : 'landing'));
    }
  }, [user]);

  const requireAuthGuard = (targetPage) => {
    if (!user && targetPage !== 'login' && targetPage !== 'register' && targetPage !== 'landing' && targetPage !== 'home') {
      setCurrentPage('register');
      setNavState({ redirectNotice: 'Silakan buat akun atau masuk terlebih dahulu untuk mengakses fitur pemesanan tiket.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    }
    return true;
  };

  const handleNavigate = (page, stateData = null) => {
    if (!user && (page === 'history' || page === 'profile' || page === 'favorites' || page === 'admin-dashboard')) {
      setCurrentPage('register');
      setNavState({ redirectNotice: 'Silakan daftar akun terlebih dahulu untuk mengakses menu ini.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setNavState(stateData);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectConcert = (concertId) => {
    if (!user) {
      setCurrentPage('register');
      setNavState({ redirectNotice: 'Silakan buat akun terlebih dahulu untuk melihat detail dan memesan tiket konser.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSelectedConcertId(concertId);
    setCurrentPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProceedToCheckout = (data) => {
    if (!requireAuthGuard('checkout')) return;
    setCheckoutData(data);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderCreated = (order) => {
    setActiveOrderData(order);
    setCurrentPage('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentUploaded = (order) => {
    setCurrentPage('history');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUploadPaymentFromHistory = (order) => {
    setActiveOrderData(order);
    setCurrentPage('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated full-page Admin Portal for ADMIN users or when admin-dashboard is selected
  if (user?.role === 'ADMIN' || currentPage === 'admin-dashboard') {
    return <AdminDashboardPage onNavigate={handleNavigate} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onNavigate={handleNavigate} activePage={currentPage} />

      <main style={{ flex: 1 }}>
        {currentPage === 'landing' && (
          <LandingPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'home' && (
          <HomePage onSelectConcert={handleSelectConcert} onNavigate={handleNavigate} />
        )}

        {currentPage === 'explore' && (
          <ExplorePage onSelectConcert={handleSelectConcert} />
        )}

        {currentPage === 'detail' && (
          <ConcertDetailPage
            concertId={selectedConcertId || 1}
            onProceedToCheckout={handleProceedToCheckout}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            checkoutData={checkoutData}
            onOrderCreated={handleOrderCreated}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'payment' && (
          <PaymentPage
            orderData={activeOrderData}
            onPaymentUploaded={handlePaymentUploaded}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            onUploadPayment={handleUploadPaymentFromHistory}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage />
        )}

        {currentPage === 'favorites' && (
          <ExplorePage onSelectConcert={handleSelectConcert} />
        )}

        {currentPage === 'login' && (
          <LoginPage onNavigate={handleNavigate} navState={navState} />
        )}

        {currentPage === 'register' && (
          <RegisterPage onNavigate={handleNavigate} navState={navState} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <CustomerChatWidget />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
