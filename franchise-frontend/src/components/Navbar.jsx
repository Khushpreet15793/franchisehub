import { useState } from 'react';

const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Why FranchiseHub', href: '#why-us' },
    { label: 'Success Stories', href: '#success-stories' },
    { label: 'How It Works', href: '#process' },
];

export default function Navbar({ onApply }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleNavigation = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <nav className="navbar container">
                <a
                    href="#home"
                    className="brand"
                    aria-label="FranchiseHub home"
                    onClick={handleNavigation}
                >
                    <span className="brand-mark">F</span>
                    <span className="brand-name">
                        Franchise<span>Hub.</span>
                    </span>
                </a>

                <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
                    {navigationLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                            onClick={handleNavigation}
                        >
                            {link.label}
                        </a>
                    ))}

                    <button
                        type="button"
                        className="mobile-apply-btn"
                        onClick={() => {
                            handleNavigation();
                            onApply();
                        }}
                    >
                        Apply for Franchise
                    </button>
                </div>

               
                <div className="nav-actions">
                    <a href="/login" className="login-link">
                        Login
                    </a>

                    <button
                        type="button"
                        className="btn btn-primary nav-apply-btn"
                        onClick={() => onApply()}
                    >
                        Apply for Franchise <span>↗</span>
                    </button>

                    <button
                        type="button"
                        className="menu-toggle"
                        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>

            </nav>
        </header>
    );
}
