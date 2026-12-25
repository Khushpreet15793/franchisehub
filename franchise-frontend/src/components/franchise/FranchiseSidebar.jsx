import { NavLink, useParams } from 'react-router-dom';

const navigationItems = [
    { id: 'my-space', label: 'My Space', path: 'my-space', icon: '⌂' },
    { id: 'todays-sale', label: "Today's Sale", path: 'todays-sale', icon: '＋' },
    { id: 'sales-history', label: 'Sales History', path: 'sales-history', icon: '▤' },
    { id: 'charts', label: 'Charts', path: 'charts', icon: '▥' },
    { id: 'settings', label: 'Settings', path: 'settings', icon: '⚙' },
];

function FranchiseSidebar({ onLogout }) {
    const { franchiseId } = useParams();

    return (
        <aside className="franchise-sidebar">
            <div className="franchise-sidebar__brand">
                <div className="franchise-sidebar__brand-icon">F</div>

                <div>
                    <h2>FranchiseHub</h2>
                    <span>Franchise Portal</span>
                </div>
            </div>

            <span className="franchise-sidebar__label">WORKSPACE</span>

            <nav className="franchise-sidebar__nav">
                {navigationItems.map((item) => (
                    <NavLink
                        key={item.id}
                        to={`/franchise/${franchiseId}/${item.path}`}
                        className={({ isActive }) =>
                            `franchise-sidebar__nav-item ${
                                isActive ? 'active' : ''
                            }`
                        }
                    >
                        <span className="franchise-sidebar__icon">
                            {item.icon}
                        </span>

                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <button
                type="button"
                className="franchise-sidebar__logout"
                onClick={onLogout}
            >
                <span>↪</span>
                Logout
            </button>
        </aside>
    );
}

export default FranchiseSidebar;
