import { useRef } from 'react';
import { franchiseStories } from '../../data/franchiseStories';

export default function FranchiseStoriesSection() {
    const trackRef = useRef(null);

    const navigate = (direction) => {
        if (!trackRef.current) return;

        trackRef.current.scrollBy({
            left: direction * trackRef.current.clientWidth * 0.8,
            behavior: 'smooth',
        });
    };

    const activeStories = franchiseStories.filter(
        (story) => story.status === 'active'
    );

    return (
        <section className="stories-section" id="success-stories">
            <div className="container">
                <div className="category-heading">
                    <div>
                        <span className="eyebrow">OUR FRANCHISE NETWORK</span>
                        <h2>Growing businesses. Local stories.</h2>
                        <p>
                            Discover franchise locations, the people behind
                            them and the food businesses they are building.
                        </p>
                    </div>

                    <div className="card-navigation">
                        <button
                            type="button"
                            aria-label="Previous franchise stories"
                            onClick={() => navigate(-1)}
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            aria-label="Next franchise stories"
                            onClick={() => navigate(1)}
                        >
                            →
                        </button>
                    </div>
                </div>

                <div className="story-track" ref={trackRef}>
                    {activeStories.map((story) => (
                        <article className="franchise-story-card" key={story.id}>
                            <div className="franchise-story-image">
                                <img
                                    src={story.image}
                                    alt={`${story.category} franchise`}
                                    loading="lazy"
                                />

                                <span className="active-status">
                                    <span />
                                    Active franchise
                                </span>
                            </div>

                            <div className="franchise-story-content">
                                <span className="eyebrow">
                                    {story.category}
                                </span>

                                <h3>{story.name}</h3>

                                <p className="story-location">
                                    {story.city}, {story.state}
                                </p>

                                <p>{story.description}</p>

                                <div className="story-card-bottom">
                                    <span>
                                        Operating since {story.operatingSince}
                                    </span>

                                    <a
                                        href={`/franchises/${story.id}`}
                                        aria-label={`Read about ${story.name}`}
                                    >
                                        ↗
                                    </a>
                                </div>

                                {story.isDemo && (
                                    <span className="demo-label">
                                        Sample preview content
                                    </span>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
