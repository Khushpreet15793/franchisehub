import { Navigate, Route, Routes } from 'react-router-dom';

import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './components/auth/LoginPage';

// Layouts
import AdminLayout from './components/admin/AdminLayout';
import FranchiseLayout from './components/franchise/FranchiseLayout';

// Admin pages
import AdminMySpacePage from './components/admin/dashboard/MySpacePage';
import ApplicantsPage from './components/admin/dashboard/ApplicantsPage';

// Franchise pages
import FranchiseMySpacePage from './components/franchise/dashboard/MySpacePage';
import TodaysSalePage from './components/franchise/dashboard/TodaysSalePage';
import SalesHistoryPage from './components/franchise/dashboard/SalesHistoryPage';
import ChartsPage from './components/franchise/dashboard/ChartsPage';
import SettingsPage from './components/franchise/dashboard/SettingsPage';

import './App.css'
import HomePage from './components/Homepage';
import AcceptInvitationPage from './components/auth/AcceptInvitationPage';
import FranchiseSelectionPage from './components/auth/SelectFranchisePage';

function App() {
    return (
        <Routes>

            <Route path="/" element={<HomePage/>} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/accept-invitation" element={<AcceptInvitationPage />} />
              <Route path="/select-franchise" element={<FranchiseSelectionPage />} />


            {/* Admin Dashboard */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="my-space" replace />} />
                    <Route path="my-space" element={<AdminMySpacePage />} />
                    <Route path="applicants" element={<ApplicantsPage />} />
                </Route>
            </Route>

            {/* Franchise Dashboard */}
            <Route element={<ProtectedRoute allowedRoles={['franchise_owner']} requireFranchiseAccess />}>
                <Route path="/franchise/:franchiseId" element={<FranchiseLayout />}>
                    <Route index element={<Navigate to="my-space" replace />}/>
                    <Route path="my-space" element={<FranchiseMySpacePage />}/>
                    <Route path="todays-sale" element={<TodaysSalePage />}/> 
                    <Route path="sales-history" element={<SalesHistoryPage />}/>
                    <Route path="charts" element={<ChartsPage />}/>
                    <Route path="settings" element={<SettingsPage />}/>
                </Route>
            </Route>

            {/* Default and unknown routes */}
            <Route path="/" element={<Navigate to="/admin/my-space" replace />}/>
            <Route path="*" element={<Navigate to="/admin/my-space" replace />}/>
        </Routes>
    );
}

export default App;