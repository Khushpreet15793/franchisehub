import AdminStatCard from '../../StatCard';

const statistics = [
    {
        id: 'sales',
        title: 'Total Sales',
        value: '₹0',
        description: 'Sales recorded so far',
        icon: '₹',
        variant: 'green',
    },
    {
        id: 'customers',
        title: 'Total Customers',
        value: '0',
        description: 'Customers visited',
        icon: '♙',
        variant: 'blue',
    },
    {
        id: 'today',
        title: "Today's Sales",
        value: '₹0',
        description: 'Sales recorded today',
        icon: '↗',
        variant: 'orange',
    },
    {
        id: 'average',
        title: 'Average Daily Sales',
        value: '₹0',
        description: 'Average across recorded days',
        icon: '▥',
        variant: 'red',
    },
];

function MySpacePage({ ownerEmail, franchiseName }) {
    return (
        <div className="franchise-dashboard">
            <section className="franchise-welcome">
                <div>
                    <span className="franchise-eyebrow">
                        FRANCHISE OVERVIEW
                    </span>

                    <h2>Welcome, {ownerEmail}</h2>

                    <p>
                        Here's an overview of your franchise business.
                    </p>
                </div>

                <div className="franchise-welcome__icon">F</div>
            </section>

            <section className="franchise-info">
                <div>
                    <span>FRANCHISE</span>
                    <strong>{franchiseName}</strong>
                </div>

                <div>
                    <span>ACCOUNT EMAIL</span>
                    <strong>{ownerEmail}</strong>
                </div>

                <div>
                    <span>ACCOUNT STATUS</span>
                    <strong className="franchise-status">Active</strong>
                </div>
            </section>

            <section className="franchise-section">
                <div className="franchise-section__heading">
                    <div>
                        <h2>Business Overview</h2>
                        <p>Your overall franchise performance.</p>
                    </div>
                </div>

                <div className="franchise-stats-grid">
                    {statistics.map((stat) => (
                        <AdminStatCard
                            key={stat.id}
                            {...stat}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default MySpacePage;