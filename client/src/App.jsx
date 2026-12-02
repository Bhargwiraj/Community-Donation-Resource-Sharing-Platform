import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Browse from './pages/public/Browse';
import ItemDetails from './pages/public/ItemDetails';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import NotFound from './pages/public/NotFound';
import Unauthorized from './pages/public/Unauthorized';

// Donor Pages
import DonorDashboard from './pages/donor/DonorDashboard';
import AddDonation from './pages/donor/AddDonation';
import MyDonations from './pages/donor/MyDonations';
import EditDonation from './pages/donor/EditDonation';
import ReceivedRequests from './pages/donor/ReceivedRequests';
import DonationHistory from './pages/donor/DonationHistory';
import DonorProfile from './pages/donor/DonorProfile';

// Receiver Pages
import ReceiverDashboard from './pages/receiver/ReceiverDashboard';
import MyRequests from './pages/receiver/MyRequests';
import RequestDetails from './pages/receiver/RequestDetails';
import ReceivedHistory from './pages/receiver/ReceivedHistory';
import ReceiverProfile from './pages/receiver/ReceiverProfile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageDonations from './pages/admin/ManageDonations';
import ManageRequests from './pages/admin/ManageRequests';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        
        <main className="flex-grow-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/items/:id" element={<ItemDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Donor Protected Routes */}
            <Route 
              path="/donor/dashboard" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <DonorDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/add" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <AddDonation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/my-items" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <MyDonations />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/edit/:id" 
              element={
                <ProtectedRoute roles={['donor', 'admin']}>
                  <EditDonation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/requests" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <ReceivedRequests />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/history" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <DonationHistory />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/profile" 
              element={
                <ProtectedRoute roles={['donor']}>
                  <DonorProfile />
                </ProtectedRoute>
              } 
            />

            {/* Receiver Protected Routes */}
            <Route 
              path="/receiver/dashboard" 
              element={
                <ProtectedRoute roles={['receiver']}>
                  <ReceiverDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/receiver/my-requests" 
              element={
                <ProtectedRoute roles={['receiver']}>
                  <MyRequests />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/receiver/requests/:id" 
              element={
                <ProtectedRoute roles={['receiver', 'donor', 'admin']}>
                  <RequestDetails />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/receiver/history" 
              element={
                <ProtectedRoute roles={['receiver']}>
                  <ReceivedHistory />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/receiver/profile" 
              element={
                <ProtectedRoute roles={['receiver']}>
                  <ReceiverProfile />
                </ProtectedRoute>
              } 
            />

            {/* Admin Protected Routes */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/users" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/items" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <ManageDonations />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/requests" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <ManageRequests />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/profile" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <DonorProfile />
                </ProtectedRoute>
              } 
            />

            {/* 404 Catch-All */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
