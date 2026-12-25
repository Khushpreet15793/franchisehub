import { useState } from 'react';

function SettingsPage() {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [message, setMessage] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            setMessage('New password and confirmation do not match.');
            return;
        }

        if (formData.newPassword.length < 8) {
            setMessage('New password must contain at least 8 characters.');
            return;
        }

        setMessage('Password form is ready. Backend integration is pending.');
    }

    return (
        <section className="franchise-section">
            <div className="franchise-section__heading">
                <div>
                    <h2>Account Settings</h2>
                    <p>Manage your account security.</p>
                </div>
            </div>

            <form className="franchise-form" onSubmit={handleSubmit}>
                <div className="franchise-form__field">
                    <label htmlFor="currentPassword">Current Password</label>
                    <input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        autoComplete="current-password"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="franchise-form__field">
                    <label htmlFor="newPassword">New Password</label>
                    <input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        autoComplete="new-password"
                        minLength="8"
                        value={formData.newPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="franchise-form__field">
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                {message && (
                    <p className="franchise-form__message" role="status">
                        {message}
                    </p>
                )}

                <button className="franchise-primary-button" type="submit">
                    Update Password
                </button>
            </form>
        </section>
    );
}

export default SettingsPage;