function StatCard({ title, value, description, icon, variant }) {
    return (
        <article className="admin-stat-card">
            <div className="admin-stat-card__top">
                <span className="admin-stat-card__title">
                    {title}
                </span>

                <div className={`admin-stat-card__icon ${variant}`}>
                    {icon}
                </div>
            </div>

            <div className="admin-stat-card__value">
                {value}
            </div>

            <p className="admin-stat-card__description">
                {description}
            </p>
        </article>
    );
}

export default StatCard;