import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function getDefaultPath(user) {
    if (!user) {
        return '/login';
    }

    if (user.role === 'admin') {
        return '/admin/my-space';
    }

    if (user.role === 'franchise_owner') {
        const franchises = user.franchises || [];

        if (franchises.length === 1) {
            return `/franchise/${franchises[0].id}/my-space`;
        }

        if (franchises.length > 1) {
            return '/select-franchise';
        }
    }

    return '/';
}

function ProtectedRoute({
    allowedRoles,
    requireFranchiseAccess = false,
}) {
    const { user, loading } = useAuth();
    const location = useLocation();
    const { franchiseId } = useParams();

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    // User must be logged in.
    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // Check the user's role.
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to={getDefaultPath(user)} replace />;
    }

    // Check whether the owner actually owns this franchise.
    if (requireFranchiseAccess) {
        const ownsFranchise = (user.franchises || []).some(
            (franchise) => String(franchise.id) === String(franchiseId)
        );

        if (!ownsFranchise) {
            return <Navigate to={getDefaultPath(user)} replace />;
        }
    }

    return <Outlet />;
}

export default ProtectedRoute;
