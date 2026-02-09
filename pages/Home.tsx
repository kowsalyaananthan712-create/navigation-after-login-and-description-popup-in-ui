import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import DescriptionModal from '../components/DescriptionModal';
import Brands from '../components/brands';
import NewArrivals from '../components/NewArrivals';
import PaydayBanner from '../components/paydayBanner';
import YoungsFavourite from '../components/YoungsFavourite';
import DownloadVoucher from '../components/mobile';
import Community from '../components/community';
import Footer from '../components/footer';
import '../styles/home.css';

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [showModal, setShowModal] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setShowModal(true), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="home-container">
      {/* User Info Bar */}
      <div className="user-info-bar">
        <div className="user-info">
          <span className="welcome-text">Welcome, {user?.name}!</span>
          <span className="user-email">({user?.email})</span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <Header />
      <DescriptionModal isOpen={showModal} onClose={() => setShowModal(false)} />
      <Brands />
      <NewArrivals />
      <PaydayBanner />
      <YoungsFavourite />
      <DownloadVoucher />
      <Community />
      <Footer />
    </div>
  );
};

export default Home;
