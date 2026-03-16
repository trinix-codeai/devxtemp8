import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import AdminLayout from '../components/layout/AdminLayout';
import HomePage from '../pages/HomePage';
import SearchResultsPage from '../pages/SearchResultsPage';
import HotelDetailsPage from '../pages/HotelDetailsPage';
import BookingWizard from '../components/booking/BookingWizard';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import CustomerDashboard from '../pages/CustomerDashboard';
import AdminPage from '../pages/AdminPage';
import HotelManagement from '../pages/admin/HotelManagement';
import UserManagement from '../pages/admin/UserManagement';
import BookingsManagement from '../pages/admin/BookingsManagement';
import AgentPage from '../pages/AgentPage';
import DashboardPage from '../pages/DashboardPage';
import NotFoundPage from '../pages/NotFoundPage';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="search" element={<SearchResultsPage />} />
                <Route path="hotel/:id" element={<HotelDetailsPage />} />
                <Route path="book/:hotelId" element={<BookingWizard />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="dashboard" element={<CustomerDashboard />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminPage />} />
                <Route path="hotels" element={<HotelManagement />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="bookings" element={<BookingsManagement />} />
                <Route path="agent" element={<AgentPage />} />
                <Route path="analytics" element={<DashboardPage />} />
            </Route>

            <Route path="*" element={<MainLayout />}>
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
