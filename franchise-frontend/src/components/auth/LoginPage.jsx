import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';


function getDashboardPath(user) {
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

        return '/';
    }

    return '/';
}

function LoginPage() {
    const { user, loading, login } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        remember: false,
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (loading) {
        return <div className="login-loading">Checking session...</div>;
    }

    if (user) {
        return <Navigate to={getDashboardPath(user)} replace />;
    }

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setSubmitting(true);
            setError('');

            const authenticatedUser = await login(formData);

            // A protected page may have redirected the user to login.
            // Only return to that page if it belongs to their role.
            const destination = getDashboardPath(authenticatedUser);

            const requestedPath = location.state?.from?.pathname;

            const canReturnToRequestedPath =
                authenticatedUser.role === 'admin'
                    ? requestedPath?.startsWith('/admin')
                    : authenticatedUser.role === 'franchise_owner'
                        ? authenticatedUser.franchises?.some(
                            (franchise) =>
                                requestedPath?.startsWith(
                                    `/franchise/${franchise.id}/`
                                )
                        )
                        : false;

            navigate(
                canReturnToRequestedPath ? requestedPath : destination,
                { replace: true }
            );

        } catch (err) {
            setError(
                err.validationErrors
                    ? Object.values(err.validationErrors).flat().join(' ')
                    : err.message || 'Unable to sign in. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="login-page">
            <section className="login-card">

                <div className="login-heading">
                    <h1>Welcome Back</h1>
                    <p>Sign in to access your FranchiseHub account.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="login-form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="login-form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <div className="login-form-options">
                        <label>
                            <input
                                type="checkbox"
                                name="remember"
                                checked={formData.remember}
                                onChange={handleChange}
                            />
                            Remember me
                        </label>
                    </div>

                    {error && (
                        <p className="login-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-submit-button"
                        disabled={submitting}
                    >
                        {submitting ? 'Signing in...' : 'Sign In'}
                    </button>

                </form>

                <p className="login-footer">
                    Don't have an account? Submit a franchise application
                    and wait for approval.
                </p>

            </section>
        </main>
    );
}

export default LoginPage;
