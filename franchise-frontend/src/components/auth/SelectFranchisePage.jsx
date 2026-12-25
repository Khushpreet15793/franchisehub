import { Navigate, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function SelectFranchisePage() {
    const { user, loading, logout } = useAuth();

    if (loading) {
        return <div>Loading franchises...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== 'franchise_owner') {
        return <Navigate to="/admin/my-space" replace />;
    }

    const franchises = user.franchises || [];

    if (franchises.length === 0) {
        return (
            <main className="franchise-selection-page">
                <h1>No approved franchises found</h1>
                <p>Please contact support if you believe this is incorrect.</p>
            </main>
        );
    }

    if (franchises.length === 1) {
        return (
            <Navigate
                to={`/franchise/${franchises[0].id}/my-space`}
                replace
            />
        );
    }

    return (
        <main className="franchise-selection-page">
            <h1>Select Your Franchise</h1>

            <p>Choose which franchise you want to manage.</p>

            <div className="franchise-selection-list">
                {franchises.map((franchise) => (
                    <Link
                        key={franchise.id}
                        to={`/franchise/${franchise.id}/my-space`}
                        className="franchise-selection-card"
                    >
                        <h2>{franchise.business_name}</h2>

                        <p>
                            {franchise.city}, {franchise.state}
                        </p>

                        <span>{franchise.category}</span>
                    </Link>
                ))}
            </div>

            <button type="button" onClick={logout}>
                Logout
            </button>
        </main>
    );
}

export default SelectFranchisePage;
