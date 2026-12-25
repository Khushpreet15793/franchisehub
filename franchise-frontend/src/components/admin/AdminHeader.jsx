function AdminHeader({ title }) {
    return (
        <header className="admin-header">
            <div>
                <h1>{title}</h1>
                <p>Manage your franchise operations from here.</p>
            </div>

            <div className="admin-header__actions">
                <button
                    type="button"
                    className="admin-header__icon-button"
                    aria-label="Notifications"
                >
                    ♧
                </button>

                <div className="admin-header__profile">
                    <div className="admin-header__avatar">A</div>

                    <div>
                        <strong>Admin</strong>
                        <span>Administrator</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;