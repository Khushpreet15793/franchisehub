import { Outlet, useLocation } from 'react-router-dom';

import FranchiseSidebar from './FranchiseSidebar';
import FranchiseHeader from './FranchiseHeader';

const pageTitles = {
    '/franchise/my-space': 'My Space',
    '/franchise/todays-sale': "Today's Sale",
    '/franchise/sales-history': 'Sales History',
    '/franchise/charts': 'Charts',
    '/franchise/settings': 'Settings',
};

function FranchiseLayout() {
    const location = useLocation();

    const title = pageTitles[location.pathname] || 'Franchise Dashboard';
 
    function handleLogout() {
        // Authentication and logout API integration will come later.
        console.log('Logout clicked');
    }

    // Temporary demonstration value.
    const ownerEmail = 'owner@example.com';

    return (
        <div className="franchise-layout">
            <FranchiseSidebar onLogout={handleLogout} />

            <main className="franchise-main">
                <FranchiseHeader
                    title={title}
                    ownerEmail={ownerEmail}
                />

                <div className="franchise-content">
                    <Outlet context={{ ownerEmail }} />
                </div>
            </main>
        </div>
    );
}

export default FranchiseLayout;