import { Outlet, useLocation } from 'react-router-dom';

import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const pageTitles = {
    '/admin/my-space': 'My Space',
    '/admin/applicants': 'Applicants',
};

function AdminLayout() {
    const location = useLocation();

    const title = pageTitles[location.pathname] || 'Admin Dashboard';

    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-main">
                <AdminHeader title={title} />

                <div className="admin-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default AdminLayout;