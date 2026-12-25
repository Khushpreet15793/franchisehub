import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function SalesHistoryPage() {
    const { franchiseId } = useParams();

    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const [sales, setSales] = useState([]);
    const [summary, setSummary] = useState({
        total_sales: 0,
        total_customers: 0,
        days_recorded: 0,
    });

    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
    });

    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function fetchSales(page = 1) {
        if (!fromDate || !toDate || fromDate > toDate) {
            setError('Please select a valid date range.');
            return;
        }

        setLoading(true);
        setError('');
        setSearched(true);

        try {
            const params = new URLSearchParams({
                from: fromDate,
                to: toDate,
                page: String(page),
                per_page: '10',
            });

            const result = await apiRequest(
                `/franchises/${franchiseId}/sales?${params.toString()}`
            );

            setSales(result.data || []);
            setSummary(result.summary || {
                total_sales: 0,
                total_customers: 0,
                days_recorded: 0,
            });
            setPagination(result.pagination);
        } catch (err) {
            setSales([]);
            setSummary({
                total_sales: 0,
                total_customers: 0,
                days_recorded: 0,
            });
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleSearch(event) {
        event.preventDefault();
        fetchSales(1);
    }

    function formatCurrency(amount) {
        return Number(amount || 0).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
        });
    }

    return (
        <section className="franchise-section">
            <div className="franchise-section__heading">
                <div>
                    <h2>Sales History</h2>
                    <p>View your daily sales for a selected period.</p>
                </div>
            </div>

            <form className="franchise-filter" onSubmit={handleSearch}>
                <div className="franchise-form__field">
                    <label htmlFor="fromDate">From Date</label>
                    <input
                        id="fromDate"
                        type="date"
                        value={fromDate}
                        max={toDate || undefined}
                        onChange={(event) => setFromDate(event.target.value)}
                        required
                    />
                </div>

                <div className="franchise-form__field">
                    <label htmlFor="toDate">To Date</label>
                    <input
                        id="toDate"
                        type="date"
                        min={fromDate || undefined}
                        value={toDate}
                        onChange={(event) => setToDate(event.target.value)}
                        required
                    />
                </div>

                <button
                    className="franchise-primary-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {error && (
                <p className="franchise-form__message" role="alert">
                    {error}
                </p>
            )}

            <div className="franchise-history-summary">
                <div>
                    <span>Total Sales in Selected Period</span>
                    <strong>{formatCurrency(summary.total_sales)}</strong>
                </div>

                <div>
                    <span>Total Customers</span>
                    <strong>{summary.total_customers}</strong>
                </div>
            </div>

            <div className="franchise-table-wrapper">
                <table className="franchise-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Total Sales</th>
                            <th>Customers Visited</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="3" className="franchise-table__empty">
                                    Loading sales records...
                                </td>
                            </tr>
                        ) : sales.length > 0 ? (
                            sales.map((sale) => (
                                <tr key={sale.id}>
                                    <td>{sale.sale_date}</td>
                                    <td>{formatCurrency(sale.total_sales)}</td>
                                    <td>{sale.total_customers}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="franchise-table__empty">
                                    {searched
                                        ? 'No sales records found for this period.'
                                        : 'Select a date range and search to view sales.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {searched && pagination.last_page > 1 && (
                <div>
                    <button
                        className="franchise-primary-button"
                        type="button"
                        disabled={loading || pagination.current_page <= 1}
                        onClick={() => fetchSales(pagination.current_page - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        {' '}Page {pagination.current_page} of {pagination.last_page}{' '}
                    </span>

                    <button
                        className="franchise-primary-button"
                        type="button"
                        disabled={
                            loading ||
                            pagination.current_page >= pagination.last_page
                        }
                        onClick={() => fetchSales(pagination.current_page + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </section>
    );
}

export default SalesHistoryPage;