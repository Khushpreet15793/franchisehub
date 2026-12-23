const footerGroups = [
    {
        title: 'Explore',
        links: [
            { label: 'Home', href: '#home' },
            { label: 'Opportunities', href: '#opportunities' },
            { label: 'Why FranchiseHub', href: '#why-us' },
            { label: 'Success Stories', href: '#success-stories' },
        ],
    },
    {
        title: 'Get started',
        links: [
            { label: 'How it works', href: '#process' },
            { label: 'Frequently asked questions', href: '#faq' },
        ],
    },
];

export default function Footer({ onApply }) {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-cta">
                    <div>
                        <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
                        <h2>Have a taste for something bigger?</h2>
                        <p>
                            Take the first step towards exploring your food
                            franchise business opportunity.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="btn btn-gold"
                        onClick={onApply}
                    >
                        Apply for a Franchise <span>↗</span>
                    </button>
                </div>

                <div className="footer-main">
                    <div className="footer-brand-column">
                        <a href="#home" className="brand footer-brand">
                            <span className="brand-mark">F</span>
                            <span className="brand-name">
                                Franchise<span>Hub.</span>
                            </span>
                        </a>

                        <p>
                            Helping aspiring entrepreneurs explore food
                            franchise opportunities with clarity, confidence
                            and a long-term perspective.
                        </p>

                        <span className="footer-location">
                            Food business opportunities, thoughtfully explored.
                        </span>
                    </div>

                    {footerGroups.map((group) => (
                        <div className="footer-link-group" key={group.title}>
                            <h3>{group.title}</h3>

                            {group.links.map((link) => (
                                <a href={link.href} key={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    ))}

                    <div className="footer-contact">
                        <h3>Let's connect</h3>
                        <p>
                            Interested in becoming a franchise partner?
                            Start with an enquiry.
                        </p>
                        <button
                            type="button"
                            className="footer-contact-link"
                            onClick={onApply}
                        >
                            Send an enquiry ↗
                        </button>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} FranchiseHub. All rights reserved.
                    </p>

                    <div>
                        <a href="#home">Privacy Policy</a>
                        <a href="#home">Terms of Use</a>
                    </div>

                    <span>Built for the next generation of food entrepreneurs.</span>
                </div>
            </div>
        </footer>
    );
}
