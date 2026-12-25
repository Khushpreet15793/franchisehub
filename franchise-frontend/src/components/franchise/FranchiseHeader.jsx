function FranchiseHeader({ title, ownerEmail }) {
    return (
        <header className="franchise-header">
            <div>
                <h1>{title}</h1>
                <p>Manage and monitor your franchise business.</p>
            </div>

            <div className="franchise-header__profile">
                <div className="franchise-header__avatar">
                    {ownerEmail?.charAt(0).toUpperCase() || 'F'}
                </div>

                <div>
                    <strong>{ownerEmail || 'Franchise Owner'}</strong>
                    <span>Franchise Owner</span>
                </div>
            </div>
        </header>
    );
}

export default FranchiseHeader;