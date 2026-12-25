import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

const statuses = ['all', 'pending', 'approved', 'rejected'];

const categoryLabels = {
    bakery: 'Bakery & Desserts',
    'fast-food': 'Fast Food',
    'non-vegetarian': 'Non-Vegetarian Dining',
};

const initialPagination = {
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
};

function ApplicantsPage() {
    const [applications, setApplications] = useState([]);

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState(initialPagination);

    const [selectedApplication, setSelectedApplication] = useState(null);
    const [rejectionApplication, setRejectionApplication] = useState(null);
    const [rejectionReason, setRejectionReason] = useState('');

    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState('');
    const [actionError, setActionError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

       async function fetchApplications() {
            try {
                setLoading(true);
                setError('');

                const params = new URLSearchParams({
                    page: String(page),
                    per_page: '10',
                });

                if (search) {
                    params.set('search', search);
                }

                if (status !== 'all') {
                    params.set('status', status);
                }

                const result = await apiRequest(
                    `/admin/applications?${params.toString()}`,
                    {
                        signal: controller.signal,
                    }
                );

                setApplications(result.data);
                setPagination(result.pagination);

            } catch (err) {
                if (err.name === 'AbortError') {
                    return;
                }

                setError(err.message);
                setApplications([]);

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchApplications();

        return () => controller.abort();
    }, [page, search, status]);

    function handleSearch(event) {
        event.preventDefault();
        setPage(1);
        setSearch(searchInput.trim());
    }

    function handleStatusChange(nextStatus) {
        setStatus(nextStatus);
        setPage(1);
    }

    function formatDate(date) {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    }

    function formatStatus(value) {
        return value.charAt(0).toUpperCase() + value.slice(1);
    }

    async function updateApplicationStatus(application, nextStatus, reason = null) {
        try {
            setActionLoading(true);
            setActionError('');

            const result = await apiRequest(
                `/admin/applications/${application.id}/status`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({
                        status: nextStatus,
                        ...(reason ? { rejection_reason: reason } : {}),
                    }),
                }
            );

            setApplications((previous) =>
                previous.map((item) =>
                    item.id === application.id
                        ? { ...item, ...result.application }
                        : item
                )
            );

            setSelectedApplication((previous) =>
                previous?.id === application.id
                    ? { ...previous, ...result.application }
                    : previous
            );

            setRejectionApplication(null);
            setRejectionReason('');

        } catch (err) {
            setActionError(err.message);

        } finally {
            setActionLoading(false);
        }
    }

    function handleApprove(application) {
        const confirmed = window.confirm(
            `Are you sure you want to approve ${application.business_name}?`
        );

        if (confirmed) {
            updateApplicationStatus(application, 'approved');
        }
    }

    function handleRejectSubmit(event) {
        event.preventDefault();

        if (!rejectionReason.trim()) {
            setActionError('Please enter a rejection reason.');
            return;
        }

        updateApplicationStatus(
            rejectionApplication,
            'rejected',
            rejectionReason.trim()
        );
    }


    function openRejectionDialog(application) {
        setRejectionApplication(application);
        setRejectionReason('');
        setActionError('');
    }

    return (
        <section className="applicants-page">
            <div className="admin-section-heading">
        
                <span className="applicants-total">
                    {pagination.total} Applications
                </span>
            </div>

            {/* Status filters */}
            <div className="applicants-status-filters">
                {statuses.map((item) => (
                    <button
                        key={item}
                        type="button"
                        className={status === item ? 'active' : ''}
                        onClick={() => handleStatusChange(item)}
                    >
                        {formatStatus(item)}
                    </button>
                ))}
            </div>

            {/* Search */}
            <form className="applicants-search" onSubmit={handleSearch}>
                <input
                    type="search"
                    placeholder="Search by applicant, email, mobile, business or city..."
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                />

                <button type="submit">Search</button>
            </form>

            {/* Table */}
            <div className="applicants-table-wrapper">
                <table className="applicants-table">
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Business Name</th>
                            <th>Location</th>
                            <th>Category</th>
                            <th>Submitted On</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="7" className="applicants-table__message">
                                    Loading applications...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan="7" className="applicants-table__message applicants-table__error">
                                    {error}
                                </td>
                            </tr>
                        ) : applications.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="applicants-table__message">
                                    No applications found.
                                </td>
                            </tr>
                        ) : (
                            applications.map((application) => (
                                <tr key={application.id}>
                                    <td>
                                        <div className="applicant-cell">
                                            <strong>{application.name}</strong>
                                            <span>{application.email_id}</span>
                                            <span>{application.mobile}</span>
                                        </div>
                                    </td>

                                    <td>{application.business_name}</td>

                                    <td>
                                        {application.city}, {application.state}
                                    </td>

                                    <td>
                                        {categoryLabels[application.category] ||
                                            application.category}
                                    </td>

                                    <td>{formatDate(application.created_at)}</td>

                                    <td>
                                        <span
                                            className={`application-status application-status--${application.status}`}
                                        >
                                            {formatStatus(application.status)}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="applicants-row-actions">
                                            <button
                                                type="button"
                                                className="applicant-action-view"
                                                onClick={() =>
                                                    setSelectedApplication(application)
                                                }
                                            >
                                                View
                                            </button>

                                            {application.status === 'pending' && (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="applicant-action-approve"
                                                        onClick={() =>
                                                            handleApprove(application)
                                                        }
                                                        disabled={actionLoading}
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="applicant-action-reject"
                                                        onClick={() =>
                                                            openRejectionDialog(application)
                                                        }
                                                        disabled={actionLoading}
                                                    >
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="applicants-pagination">
                <span>
                    Showing {applications.length
                        ? (pagination.current_page - 1) * pagination.per_page + 1
                        : 0}
                    {' '}to{' '}
                    {(pagination.current_page - 1) * pagination.per_page +
                        applications.length}
                    {' '}of {pagination.total}
                </span>

                <div>
                    <button
                        type="button"
                        disabled={loading || page <= 1}
                        onClick={() => setPage((previous) => previous - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        {pagination.current_page} / {pagination.last_page}
                    </span>

                    <button
                        type="button"
                        disabled={
                            loading ||
                            page >= pagination.last_page
                        }
                        onClick={() => setPage((previous) => previous + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Application details modal */}
            {selectedApplication && (
                <div
                    className="application-modal-overlay"
                    onClick={() => setSelectedApplication(null)}
                >
                    <div
                        className="application-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="application-modal-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="application-modal__header">
                            <div>
                                <h2 id="application-modal-title">
                                    Application Details
                                </h2>
                                <p>Application #{selectedApplication.id}</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedApplication(null)}
                                aria-label="Close details"
                            >
                                ×
                            </button>
                        </div>

                        <div className="application-details">
                            <h3>Applicant Information</h3>

                            <div className="application-details__grid">
                                <Detail label="Full Name" value={selectedApplication.name} />
                                <Detail label="Email" value={selectedApplication.email_id} />
                                <Detail label="Mobile" value={selectedApplication.mobile} />
                                <Detail label="Address" value={selectedApplication.address} />
                            </div>

                            <h3>Business Information</h3>

                            <div className="application-details__grid">
                                <Detail label="Business Name" value={selectedApplication.business_name} />
                                <Detail label="Category" value={categoryLabels[selectedApplication.category] || selectedApplication.category} />
                                <Detail label="Site Location" value={selectedApplication.site_location} />
                                <Detail label="Area Dimensions" value={selectedApplication.area_dimensions} />
                                <Detail label="Floor" value={selectedApplication.floor} />
                                <Detail label="Ownership" value={selectedApplication.ownership_status} />
                            </div>

                            <h3>Location Information</h3>

                            <div className="application-details__grid">
                                <Detail label="City" value={selectedApplication.city} />
                                <Detail label="State" value={selectedApplication.state} />
                                <Detail label="Pincode" value={selectedApplication.pincode} />
                                <Detail label="Submitted On" value={formatDate(selectedApplication.created_at)} />
                            </div>

                            {selectedApplication.rejection_reason && (
                                <>
                                    <h3>Rejection Information</h3>
                                    <Detail
                                        label="Reason"
                                        value={selectedApplication.rejection_reason}
                                    />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Rejection dialog */}
            {rejectionApplication && (
                <div className="application-modal-overlay">
                    <form
                        className="application-modal application-rejection-modal"
                        onSubmit={handleRejectSubmit}
                    >
                        <div className="application-modal__header">
                            <div>
                                <h2>Reject Application</h2>
                                <p>{rejectionApplication.business_name}</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setRejectionApplication(null)}
                                aria-label="Close rejection dialog"
                            >
                                ×
                            </button>
                        </div>

                        <label htmlFor="rejectionReason">
                            Reason for rejection
                        </label>

                        <textarea
                            id="rejectionReason"
                            value={rejectionReason}
                            onChange={(event) =>
                                setRejectionReason(event.target.value)
                            }
                            rows="4"
                            maxLength="2000"
                            required
                            placeholder="Enter the reason for rejecting this application..."
                        />

                        {actionError && (
                            <p className="applicants-action-error" role="alert">
                                {actionError}
                            </p>
                        )}

                        <div className="application-modal__actions">
                            <button
                                type="button"
                                onClick={() => setRejectionApplication(null)}
                                disabled={actionLoading}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={actionLoading}
                            >
                                {actionLoading ? 'Submitting...' : 'Confirm Rejection'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {actionError && !rejectionApplication && (
                <p className="applicants-action-error" role="alert">
                    {actionError}
                </p>
            )}
        </section>
    );
}

function Detail({ label, value }) {
    return (
        <div className="application-detail">
            <span>{label}</span>
            <strong>{value || '—'}</strong>
        </div>
    );
}

export default ApplicantsPage;
