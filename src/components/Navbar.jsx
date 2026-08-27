import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="navbar">

            <a
                href="#home"
                className="navbar-logo"
                onClick={closeMenu}
            >
                🐾 Paw<span>Haven</span>
            </a>


            {/* DESKTOP NAVIGATION */}

            <nav className="desktop-nav">

                <a href="#home">Home</a>

                <a href="#puppies">Puppies</a>

                <a href="#about">About</a>

                <a href="#services">Services</a>

                <a href="#contact">Contact</a>

            </nav>


            {/* DESKTOP CTA */}

            <a
                href="#puppies"
                className="navbar-cta"
            >
                Find Your Puppy
            </a>


            {/* MOBILE BUTTON */}

            <button
                className="mobile-menu-button"
                onClick={() =>
                    setMenuOpen(!menuOpen)
                }
                aria-label="Toggle navigation menu"
            >
                {menuOpen ? "✕" : "☰"}
            </button>


            {/* MOBILE MENU */}

            <nav
                className={`mobile-nav ${
                    menuOpen ? "open" : ""
                }`}
            >

                <a
                    href="#home"
                    onClick={closeMenu}
                >
                    Home
                </a>

                <a
                    href="#puppies"
                    onClick={closeMenu}
                >
                    Puppies
                </a>

                <a
                    href="#about"
                    onClick={closeMenu}
                >
                    About
                </a>

                <a
                    href="#services"
                    onClick={closeMenu}
                >
                    Services
                </a>

                <a
                    href="#contact"
                    onClick={closeMenu}
                >
                    Contact
                </a>

                <a
                    href="#puppies"
                    className="mobile-nav-cta"
                    onClick={closeMenu}
                >
                    Find Your Puppy
                </a>

            </nav>

        </header>
    );
}

export default Navbar;