
import { useRef } from 'react';
import { franchiseCategories } from '../../data/franchiseCategories';

export default function CategorySection({ onApply }) {
    const scrollRef = useRef(null);

    const scrollCards = (direction) => {
        const container = scrollRef.current;

        if (!container) return;

        const distance = container.clientWidth * 0.75;

        container.scrollBy({
            left: direction * distance,
            behavior: 'smooth',
        });
    };

    return (
        <section className="category-section" id="categories">
            <div className="container">
                <div className="category-heading">
                    <div>
                        <span className="eyebrow">EXPLORE FRANCHISE CATEGORIES</span>
                        <h2>Find the food business that inspires you.</h2>
                        <p>
                            From beautiful bakeries to quick-service favourites,
                            explore a category that matches your business vision.
                        </p>
                    </div>

                    <div className="card-navigation">
                        <button
                            type="button"
                            aria-label="Scroll categories left"
                            onClick={() => scrollCards(-1)}
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            aria-label="Scroll categories right"
                            onClick={() => scrollCards(1)}
                        >
                            →
                        </button>
                    </div>
                </div>

                <div className="category-track" ref={scrollRef}>
                    {franchiseCategories.map((category) => (
                        <article className="category-card" key={category.id}>
                            <button
                                type="button"
                                className="category-image-button"
                                onClick={() => onApply(category.id)}
                                aria-label={`Apply for ${category.name}`}
                            >
                                <img
                                    src={category.image}
                                    alt={category.imageAlt}
                                    loading="lazy"
                                />
                                <span className="category-image-arrow">↗</span>
                            </button>

                            <div className="category-card-content">
                                <span className="eyebrow">
                                    {category.countLabel}
                                </span>

                                <h3>{category.name}</h3>
                                <span className="category-subtitle">
                                    {category.subtitle}
                                </span>

                                <p>{category.description}</p>

                                <button
                                    type="button"
                                    className="category-apply-link"
                                    onClick={() => onApply(category.id)}
                                >
                                    Explore this category <span>↗</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
