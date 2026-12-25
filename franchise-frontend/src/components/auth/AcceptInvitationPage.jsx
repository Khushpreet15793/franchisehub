import { useEffect, useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate,
    useSearchParams,
} from 'react-router-dom';

import { apiRequest } from '../services/api';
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
    }

    return '/';
}

function AcceptInvitationPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const navigate = useNavigate();
    const { user, loading: authLoading, acceptInvitation } = useAuth();

    const [invitation, setInvitation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        if (!token) {
            setError('Invitation token is missing.');
            setLoading(false);
            return;
        }

        let active = true;

        async function validateInvitation() {
            try {
                const result = await apiRequest(
                    `/invitations/validate?token=${encodeURIComponent(token)}`
                );

                if (!active) return;

                setInvitation(result.invitation);

                setFormData((previous) => ({
                    ...previous,
                    name: result.invitation.name || '',
                }));

            } catch (err) {
                if (active) {
                    setError(
                        err.validationErrors
                            ? Object.values(err.validationErrors).flat().join(' ')
                            : err.message || 'This invitation is invalid or expired.'
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        validateInvitation();

        return () => {
            active = false;
        };
    }, [token]);

    if (authLoading) {
        return <div className="invitation-loading">Checking session...</div>;
    }

    // If someone is already authenticated, don't allow them to create
    // another account through this page.
    if (user) {
        return <Navigate to={getDashboardPath(user)} replace />;
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setSubmitting(true);
            setError('');

            const payload = {
                token,
            };

            // Existing owners reuse their existing account.
            if (!invitation.existing_account) {
                if (formData.password !== formData.password_confirmation) {
                    setError('Passwords do not match.');
                    return;
                }

                payload.name = formData.name;
                payload.password = formData.password;
                payload.password_confirmation = formData.password_confirmation;
            }

            const authenticatedUser = await acceptInvitation(payload);

            navigate(getDashboardPath(authenticatedUser), {
                replace: true,
            });

        } catch (err) {
            setError(
                err.validationErrors
                    ? Object.values(err.validationErrors).flat().join(' ')
                    : err.message || 'Unable to accept this invitation.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return <div className="invitation-loading">Verifying your invitation...</div>;
    }

    if (!invitation) {
        return (
            <main className="invitation-page">
                <section className="invitation-card">
                    <h1>Invitation unavailable</h1>
                    <p className="invitation-error">{error}</p>
                    <Link to="/">Return to homepage</Link>
                </section>
            </main>
        );
    }

    return (
        <main className="invitation-page">
            <section className="invitation-card">

                <div className="invitation-heading">
                    <h1>Welcome to FranchiseHub</h1>
                    <p>Your franchise application has been approved.</p>
                </div>

                <div className="invitation-business">
                    <span>Approved Franchise</span>
                    <strong>{invitation.business_name}</strong>
                    <span>{invitation.email}</span>
                </div>

                {invitation.existing_account ? (
                    <div className="invitation-existing-account">
                        <h3>Existing account found</h3>
                        <p>
                            This email address is already associated with a
                            FranchiseHub owner account. Accepting this invitation
                            will link this franchise to your existing account.
                            Your existing password will remain unchanged.
                        </p>
                    </div>
                ) : (
                    <>
                        <h2>Create your account</h2>

                        <p className="invitation-description">
                            Set up your login credentials to access your franchise dashboard.
                        </p>
                    </>
                )}

                <form onSubmit={handleSubmit}>

                    {!invitation.existing_account && (
                        <>
                            <div className="invitation-form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    maxLength="255"
                                    autoComplete="name"
                                />
                            </div>

                            <div className="invitation-form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    minLength="8"
                                    autoComplete="new-password"
                                />
                            </div>

                            <div className="invitation-form-group">
                                <label htmlFor="password_confirmation">
                                    Confirm Password
                                </label>
                                <input
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    type="password"
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    required
                                    minLength="8"
                                    autoComplete="new-password"
                                />
                            </div>
                        </>
                    )}

                    {error && (
                        <p className="invitation-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Processing...'
                            : invitation.existing_account
                                ? 'Accept Invitation'
                                : 'Create Account'}
                    </button>

                </form>
            </section>
        </main>
    );
}

export default AcceptInvitationPage;
