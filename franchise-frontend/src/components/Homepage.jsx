import { useCallback, useState } from 'react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ApplicationModal from '../components/franchise/ApplicationModal';
import CategorySection from '../components/franchise/CategorySection';
import FranchiseStoriesSection from '../components/franchise/FranchiseStoriesSection';

import '../App.css';

const opportunities = [
    {
        number: '01',
        category: 'QUICK SERVICE',
        title: 'Quick Service Restaurants',
        description:
            'Build a convenient food destination with a focused menu and a customer-first experience.',
        image:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop',
        tags: ['Fast casual', 'High convenience'],
    },
    {
        number: '02',
        category: 'CAFE & BAKERY',
        title: 'Cafes & Bakeries',
        description:
            'Create a welcoming space for coffee, fresh bakes, conversations and everyday visits.',
        image:
            'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&auto=format&fit=crop',
        tags: ['Coffee culture', 'Everyday visits'],
    },
    {
        number: '03',
        category: 'CASUAL DINING',
        title: 'Casual Dining',
        description:
            'Bring memorable meals and comfortable dining experiences to your local community.',
        image:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop',
        tags: ['Dining experience', 'Community'],
    },
];

const benefits = [
    {
        number: '01',
        title: 'A clearer starting point',
        description:
            'Understand the franchise process, investment considerations and the decisions ahead.',
        icon: '↗',
    },
    {
        number: '02',
        title: 'Guidance at every stage',
        description:
            'Get structured support as you explore, evaluate and prepare your franchise application.',
        icon: '◎',
    },
    {
        number: '03',
        title: 'Location-focused planning',
        description:
            'Think through location suitability, target customers and the local market before committing.',
        icon: '⌖',
    },
    {
        number: '04',
        title: 'A long-term perspective',
        description:
            'Build with attention to operations, customer experience and sustainable business practices.',
        icon: '✳',
    },
];

const processSteps = [
    {
        number: '01',
        title: 'Share your interest',
        description:
            'Tell us about yourself, your preferred location and your investment expectations.',
    },
    {
        number: '02',
        title: 'Explore the opportunity',
        description:
            'Review available concepts and understand their requirements and suitability.',
    },
    {
        number: '03',
        title: 'Application review',
        description:
            'Our team reviews your information and may contact you for additional details.',
    },
    {
        number: '04',
        title: 'Plan your next steps',
        description:
            'Eligible applicants can proceed with detailed discussions, evaluation and planning.',
    },
];

const faqs = [
    {
        question: 'How do I apply for a food franchise?',
        answer:
            'Start by submitting your interest form. You can share your contact details, preferred city, investment range and food category. The team can then review your enquiry and explain the next steps.',
    },
    {
        question: 'How much investment is required?',
        answer:
            'Investment depends on the franchise concept, location, premises, equipment and operating requirements. The actual amount should be confirmed for each opportunity before making a commitment.',
    },
    {
        question: 'Can I apply if I have no restaurant experience?',
        answer:
            'You can submit an enquiry even if you are new to the food business. Relevant experience, operational readiness and other eligibility requirements will be considered during the review.',
    },
    {
        question: 'How long does the application process take?',
        answer:
            'Timelines vary depending on the opportunity, completeness of your application and the review process. Any expected timeline should be communicated during your discussions with the franchise team.',
    },
    {
        question: 'Does submitting an application guarantee approval?',
        answer:
            'No. Submitting an application is an expression of interest. Approval depends on eligibility, location suitability, business requirements and the applicable review process.',
    },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
    return (
        <div className={`section-heading ${centered ? 'text-center' : ''}`}>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
        </div>
    );
}

function HeroSection({ onApply }) {
    return (
        <section className="hero-section" id="home">
            <div className="hero-image" aria-hidden="true" />

            <div className="container hero-content">
                <div className="hero-copy">
                    <span className="hero-eyebrow">
                        <span className="eyebrow-dot" />
                        YOUR NEXT BUSINESS CHAPTER STARTS HERE
                    </span>

                    <h1>
                        Turn your passion for food into a{' '}
                        <span>business of your own.</span>
                    </h1>

                    <p>
                        Explore food franchise opportunities, discover the right
                        business model and take your first step towards building
                        something meaningful.
                    </p>

                    <div className="hero-actions">
                        <button
                            type="button"
                            className="btn btn-gold"
                            onClick={onApply}
                        >
                            Apply for a Franchise <span>↗</span>
                        </button>

                        <a href="#opportunities" className="btn btn-outline-light">
                            Explore opportunities <span>↓</span>
                        </a>
                    </div>

                    <div className="hero-note">
                        <span className="hero-note-icon">✳</span>
                        <span>
                            Start with a conversation.
                            <strong> Explore before you commit.</strong>
                        </span>
                    </div>
                </div>

                <div className="hero-side-note">
                    <span>01 / 03</span>
                    <span className="hero-side-line" />
                    <span>FOOD. BUSINESS. OPPORTUNITY.</span>
                </div>
            </div>

            <div className="hero-bottom">
                <div className="container hero-bottom-inner">
                    <span>Explore your possibilities</span>
                    <div>
                        <a href="#opportunities">Our opportunities</a>
                        <a href="#process">How it works</a>
                        <a href="#why-us">Why partner with us</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

function OpportunitySection({ onApply }) {
    return (
        <section className="section opportunities-section" id="opportunities">
            <div className="container">
                <div className="section-top-row">
                    <SectionHeading
                        eyebrow="FIND YOUR SPACE"
                        title="Find a food business that feels right."
                        description="Different concepts, different customers and different ways to build a food business. Explore the categories that interest you."
                    />

                    <button
                        type="button"
                        className="text-link"
                        onClick={onApply}
                    >
                        Discuss an opportunity <span>↗</span>
                    </button>
                </div>

                <div className="opportunity-grid">
                    {opportunities.map((item) => (
                        <article className="opportunity-card" key={item.number}>
                            <div className="opportunity-image-wrap">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                />
                                <span className="opportunity-number">
                                    {item.number}
                                </span>
                            </div>

                            <div className="opportunity-content">
                                <span className="eyebrow">{item.category}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>

                                <div className="tag-list">
                                    {item.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    className="card-link"
                                    onClick={onApply}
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

function WhyChooseUs() {
    return (
        <section className="section why-section" id="why-us">
            <div className="container why-layout">
                <div className="why-intro">
                    <span className="eyebrow">MORE THAN AN APPLICATION</span>

                    <h2>
                        A thoughtful start can make all the difference.
                    </h2>

                    <p>
                        Starting a food business involves more than choosing
                        a concept. It means understanding the market, planning
                        your investment and preparing for everyday operations.
                    </p>

                    <a href="#process" className="btn btn-dark">
                        Understand the process <span>↗</span>
                    </a>
                </div>

                <div className="benefit-grid">
                    {benefits.map((benefit) => (
                        <article className="benefit-card" key={benefit.number}>
                            <div className="benefit-top">
                                <span>{benefit.number}</span>
                                <span className="benefit-icon">{benefit.icon}</span>
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function SuccessStories() {
    return (
        <section className="section stories-section" id="success-stories">
            <div className="container">
                <SectionHeading
                    eyebrow="THE PEOPLE BEHIND THE BUSINESS"
                    title="Every great food business has a story."
                    description="A successful franchise journey is built through thoughtful decisions, consistent operations and meaningful customer experiences."
                    centered
                />

                <div className="stories-grid">
                    <article className="story-card story-featured">
                        <img
                            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1100&auto=format&fit=crop"
                            alt="Welcoming restaurant dining space"
                            loading="lazy"
                        />
                        <div className="story-overlay">
                            <span>THE RIGHT EXPERIENCE</span>
                            <h3>Creating a place customers want to return to.</h3>
                            <p>
                                Great hospitality begins with the details:
                                quality, consistency and a welcoming experience.
                            </p>
                        </div>
                    </article>

                    <article className="story-card story-secondary">
                        <img
                            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop"
                            alt="Cafe interior with warm lighting"
                            loading="lazy"
                        />
                        <div className="story-overlay">
                            <span>BUILT AROUND COMMUNITY</span>
                            <h3>More than a place to eat. A place to belong.</h3>
                        </div>
                    </article>
                </div>

                <p className="stories-disclaimer">
                    These are illustrative brand-experience themes, not
                    verified franchise testimonials or performance claims.
                    Verified partner stories can be added here as the business grows.
                </p>
            </div>
        </section>
    );
}

function ProcessSection({ onApply }) {
    return (
        <section className="section process-section" id="process">
            <div className="container">
                <SectionHeading
                    eyebrow="A SIMPLE STARTING JOURNEY"
                    title="From first interest to your next big step."
                    description="A clear process helps you understand what happens at every stage of exploring a franchise."
                    centered
                />

                <div className="process-grid">
                    {processSteps.map((step) => (
                        <article className="process-card" key={step.number}>
                            <span className="process-number">{step.number}</span>
                            <div className="process-line" />
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>

                <div className="process-cta">
                    <div>
                        <span className="eyebrow">READY TO TAKE THE FIRST STEP?</span>
                        <h3>Let's talk about your franchise goals.</h3>
                    </div>

                    <button
                        type="button"
                        className="btn btn-gold"
                        onClick={onApply}
                    >
                        Apply for a Franchise <span>↗</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

function SupportSection() {
    return (
        <section className="support-section">
            <div className="container support-layout">
                <div className="support-image">
                    <img
                        src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1100&auto=format&fit=crop"
                        alt="Professional food preparation in a restaurant kitchen"
                        loading="lazy"
                    />
                    <div className="support-image-caption">
                        <span>GOOD FOOD</span>
                        <span>STRONG OPERATIONS</span>
                        <span>BETTER EXPERIENCES</span>
                    </div>
                </div>

                <div className="support-content">
                    <span className="eyebrow">BUILT ON THE RIGHT FOUNDATIONS</span>
                    <h2>
                        A food business needs a strong plan behind every plate.
                    </h2>
                    <p>
                        From location and customer understanding to operational
                        readiness, consider the foundations that help a food
                        business move in the right direction.
                    </p>

                    <ul className="support-list">
                        <li>
                            <span>✓</span>
                            Location and market considerations
                        </li>
                        <li>
                            <span>✓</span>
                            Concept and customer experience planning
                        </li>
                        <li>
                            <span>✓</span>
                            Operational and team readiness
                        </li>
                        <li>
                            <span>✓</span>
                            Understanding investment requirements
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

function FAQSection() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="section faq-section" id="faq">
            <div className="container faq-layout">
                <div>
                    <span className="eyebrow">GOOD TO KNOW</span>
                    <h2>Questions before you begin?</h2>
                    <p>
                        Here are a few things worth understanding before
                        exploring a food franchise opportunity.
                    </p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <article className="faq-item" key={faq.question}>
                                <button
                                    type="button"
                                    className="faq-question"
                                    aria-expanded={isOpen}
                                    onClick={() =>
                                        setOpenIndex(isOpen ? -1 : index)
                                    }
                                >
                                    <span>{faq.question}</span>
                                    <span className="faq-toggle">
                                        {isOpen ? '−' : '+'}
                                    </span>
                                </button>

                                {isOpen && (
                                    <p className="faq-answer">{faq.answer}</p>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default function HomePage() {
    const [applicationOpen, setApplicationOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');

    const openApplication = useCallback((categoryId = '') => {
        setSelectedCategory(categoryId);
        setApplicationOpen(true);
    }, []);

    const closeApplication = useCallback(() => {
        setApplicationOpen(false);
    }, []);

    return (
        <>
            <Navbar onApply={() => openApplication()} />

            <main>
                <HeroSection onApply={() => openApplication()} />

                <CategorySection onApply={openApplication} />

                <FranchiseStoriesSection />

                <WhyChooseUs />

                <ProcessSection onApply={() => openApplication()} />

                <SupportSection />

                <FAQSection />
            </main>

            <Footer onApply={() => openApplication()} />

            <ApplicationModal
                isOpen={applicationOpen}
                onClose={closeApplication}
                initialCategory={selectedCategory}
            />

        </>
    );
}
