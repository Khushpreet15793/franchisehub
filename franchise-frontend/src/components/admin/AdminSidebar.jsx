import { NavLink } from 'react-router-dom';

const navigationItems = [
    {
        id: 'my-space',
        label: 'My Space',
        path: '/admin/my-space',
        icon: '⌂',
    },
    {
        id: 'applicants',
        label: 'Applicants',
        path: '/admin/applicants',
        icon: '▤',
    },
];

function AdminSidebar() {
    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar__brand">
                <div className="admin-sidebar__brand-icon">F</div>

                <div>
                    <h2>FranchiseHub</h2>
                    <span>Administration</span>
                </div>
            </div>

            <div className="admin-sidebar__section">
                <span className="admin-sidebar__section-label">
                    WORKSPACE
                </span>

                <nav className="admin-sidebar__nav">
                    {navigationItems.map((item) => (
                        <NavLink
                            key={item.id}
                            to={item.path}
                            className={({ isActive }) =>
                                `admin-sidebar__nav-item ${
                                    isActive ? 'active' : ''
                                }`
                            }
                        >
                            <span className="admin-sidebar__nav-icon">
                                {item.icon}
                            </span>

                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="admin-sidebar__footer">
                <div className="admin-sidebar__user-avatar">A</div>

                <div className="admin-sidebar__user-info">
                    <strong>Administrator</strong>
                    <span>Admin Account</span>
                </div>
            </div>
        </aside>
    );
}

export default AdminSidebar;