function Footer() {
    return (
        <footer className="footer">

            <div className="footer-main">

                <div className="footer-brand">

                    <a
                        href="#home"
                        className="footer-logo"
                    >
                        🐾 Paw<span>Haven</span>
                    </a>

                    <p>
                        Helping loving families find their
                        perfect companions.
                    </p>

                </div>


                <div className="footer-column">

                    <h3>Explore</h3>

                    <a href="#home">Home</a>
                    <a href="#puppies">Puppies</a>
                    <a href="#about">About Us</a>
                    <a href="#services">Services</a>

                </div>


                <div className="footer-column">

                    <h3>Contact</h3>

                    <a href="#contact">
                        Get In Touch
                    </a>

                    <a href="mailto:Godsakinn@gmail.com">
                        Godsakinn@gmail.com
                    </a>

                    <a href="tel:+1234567890">
                        +1 (365) 332-9705
                    </a>

                </div>

            </div>


            <div className="footer-bottom">

                <p>
                    © 2026 PawHaven. All rights reserved.
                </p>

                <div>
                    <a href="#privacy">
                        Privacy
                    </a>

                    <a href="#terms">
                        Terms
                    </a>
                </div>

            </div>

        </footer>
    );
}

export default Footer;