import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../../services/api';

function ChartsPage() {
    const { franchiseId } = useParams();

    const [monthlySales, setMonthlySales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;

        async function fetchMonthlySales() {
            setLoading(true);
            setError('');

            try {
                const now = new Date();
                const year = now.getFullYear();

                const from = `${year}-01-01`;
                const to = now.toLocaleDateString('en-CA');

                const params = new URLSearchParams({
                    from,
                    to,
                    page: '1',
                    per_page: '100',
                });

                const firstResult = await apiRequest(
                    `/franchises/${franchiseId}/sales?${params.toString()}`
                );

                let allSales = [...(firstResult.data || [])];

                // Fetch remaining pages if there are more than 100 records.
                for (
                    let page = 2;
                    page <= firstResult.pagination.last_page;
                    page++
                ) {
                    const pageParams = new URLSearchParams({
                        from,
                        to,
                        page: String(page),
                        per_page: '100',
                    });

                    const result = await apiRequest(
                        `/franchises/${franchiseId}/sales?${pageParams.toString()}`
                    );

                    allSales = allSales.concat(result.data || []);
                }

                const monthNames = [
                    'Jan', 'Feb', 'Mar', 'Apr',
                    'May', 'Jun', 'Jul', 'Aug',
                    'Sep', 'Oct', 'Nov', 'Dec',
                ];

                const monthlyTotals = monthNames.map((month, index) => {
                    const total = allSales
                        .filter((sale) => {
                            const saleMonth = Number(
                                sale.sale_date.substring(5, 7)
                            );

                            return saleMonth === index + 1;
                        })
                        .reduce(
                            (sum, sale) => sum + Number(sale.total_sales),
                            0
                        );

                    return {
                        month,
                        sales: total,
                    };
                });

                if (!cancelled) {
                    setMonthlySales(monthlyTotals);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchMonthlySales();

        return () => {
            cancelled = true;
        };
    }, [franchiseId]);

    const maximumSales = Math.max(
        ...monthlySales.map((item) => item.sales),
        0
    );

    return (
        <section className="franchise-section">
            <div className="franchise-section__heading">
                <div>
                    <h2>Business Analytics</h2>
                    <p>Understand your franchise sales performance.</p>
                </div>
            </div>

            <div className="franchise-chart-card">
                <h3>Monthly Sales Overview</h3>
                <p>Sales performance for the current year</p>

                {loading ? (
                    <p>Loading sales analytics...</p>
                ) : error ? (
                    <p className="franchise-form__message" role="alert">
                        {error}
                    </p>
                ) : monthlySales.length > 0 ? (
                    <div className="franchise-bar-chart">
                        {monthlySales.map((item) => (
                            <div
                                className="franchise-bar-chart__item"
                                key={item.month}
                            >
                                <span className="franchise-bar-chart__value">
                                    ₹{(item.sales / 1000).toFixed(1)}k
                                </span>

                                <div className="franchise-bar-chart__track">
                                    <div
                                        className="franchise-bar-chart__bar"
                                        style={{
                                            height: maximumSales > 0
                                                ? `${(item.sales / maximumSales) * 100}%`
                                                : '0%',
                                        }}
                                    />
                                </div>

                                <span className="franchise-bar-chart__label">
                                    {item.month}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No sales data available.</p>
                )}
            </div>
        </section>
    );
}

export default ChartsPage;