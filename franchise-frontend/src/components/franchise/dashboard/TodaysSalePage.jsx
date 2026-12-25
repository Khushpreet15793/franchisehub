import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function TodaysSalePage() {
    const { franchiseId } = useParams();

    const [formData, setFormData] = useState({
        saleDate: new Date().toLocaleDateString('en-CA'),
        totalSales: '',
        totalCustomers: '',
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            const result = await apiRequest(
                `/franchises/${franchiseId}/daily-sales`,
                {
                    method: 'POST',
                    body: JSON.stringify({
                        sale_date: formData.saleDate,
                        total_sales: Number(formData.totalSales),
                        total_customers: Number(formData.totalCustomers),
                    }),
                }
            );

            setMessage(result.message || 'Daily sales saved successfully.');
        } catch (err) {
            setError(
                Object.values(err.validationErrors || {})
                    .flat()
                    .join(' ') || err.message
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="franchise-section">
            <div className="franchise-section__heading">
                <div>
                    <h2>Record Today's Sale</h2>
                    <p>Enter the sales summary for your franchise.</p>
                </div>
            </div>

            <form className="franchise-form" onSubmit={handleSubmit}>
                <div className="franchise-form__field">
                    <label htmlFor="saleDate">Sales Date</label>
                    <input
                        id="saleDate"
                        type="date"
                        name="saleDate"
                        value={formData.saleDate}
                        max={new Date().toLocaleDateString('en-CA')}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="franchise-form__field">
                    <label htmlFor="totalSales">Total Sales (₹)</label>
                    <input
                        id="totalSales"
                        type="number"
                        name="totalSales"
                        placeholder="Enter total sales"
                        min="0"
                        step="0.01"
                        value={formData.totalSales}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="franchise-form__field">
                    <label htmlFor="totalCustomers">
                        Total Customers Visited
                    </label>
                    <input
                        id="totalCustomers"
                        type="number"
                        name="totalCustomers"
                        placeholder="Enter number of customers"
                        min="0"
                        step="1"
                        value={formData.totalCustomers}
                        onChange={handleChange}
                        required
                    />
                </div>

                {message && (
                    <p className="franchise-form__message" role="status">
                        {message}
                    </p>
                )}

                {error && (
                    <p className="franchise-form__message" role="alert">
                        {error}
                    </p>
                )}

                <button
                    className="franchise-primary-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Saving...' : 'Save Daily Sales'}
                </button>
            </form>
        </section>
    );
}

export default TodaysSalePage;