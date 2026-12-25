import AdminStatCard from '../../StatCard';

const statistics = [
    {
        id: 'total',
        title: 'Total Applications',
        value: '248',
        description: 'All applications received',
        icon: '▤',
        variant: 'blue',
    },
    {
        id: 'pending',
        title: 'Pending Applications',
        value: '42',
        description: 'Awaiting admin review',
        icon: '◷',
        variant: 'orange',
    },
    {
        id: 'approved',
        title: 'Approved Applications',
        value: '186',
        description: 'Successfully approved',
        icon: '✓',
        variant: 'green',
    },
    {
        id: 'rejected',
        title: 'Rejected Applications',
        value: '20',
        description: 'Applications declined',
        icon: '×',
        variant: 'red',
    },
];

function MySpacePage() {
    return (
        <div className="my-space">
            <section className="my-space__welcome">
                <div>
                    <span className="my-space__eyebrow">
                        ADMIN OVERVIEW
                    </span>

                    <h2>Welcome back, Administrator!</h2>

                    <p>
                        Here's an overview of your franchise
                        applications and business activity.
                    </p>
                </div>

                <div className="my-space__welcome-icon">
                    F
                </div>
            </section>

            <section className="my-space__section">
                <div className="admin-section-heading">
                    <div>
                        <h2>Application Overview</h2>
                        <p>Track the current application status.</p>
                    </div>
                </div>

                <div className="admin-stats-grid">
                    {statistics.map((stat) => (
                        <AdminStatCard
                            key={stat.id}
                            title={stat.title}
                            value={stat.value}
                            description={stat.description}
                            icon={stat.icon}
                            variant={stat.variant}
                        />
                    ))}
                </div>
            </section>

            <section className="my-space__section">
                <div className="admin-section-heading">
                    <div>
                        <h2>Recent Activity</h2>
                        <p>
                            Your latest application activity will
                            appear here.
                        </p>
                    </div>
                </div>

                <div className="admin-empty-state">
                    <div className="admin-empty-state__icon">▤</div>

                    <h3>Activity will appear here</h3>

                    <p>
                        Once applicants start submitting applications,
                        you'll be able to monitor recent activity here.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default MySpacePage;