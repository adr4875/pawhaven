import pic from "../assets/hero/hero-puppy.jpg"

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <p className="hero-eyebrow">
                    <span>🐾</span>
                    WELCOME TO PAWHAVEN
                </p>

                <h1>
                    Find Your
                    <span>Perfect</span>
                    Companion
                </h1>

                <p className="hero-description">
                    Discover beautiful, loving puppies ready
                    to become a cherished part of your family.
                </p>

                <div className="hero-buttons">

                    <a
                        href="#puppies"
                        className="primary-button"
                    >
                        Explore Puppies
                        <span>→</span>
                    </a>

                    <a
                        href="#about"
                        className="secondary-button"
                    >
                        Learn More
                    </a>

                </div>


                <div className="hero-stats">

                    <div className="stat">
                        <strong>100+</strong>
                        <span>Happy Families</span>
                    </div>

                    <div className="stat">
                        <strong>25+</strong>
                        <span>Dog Breeds</span>
                    </div>

                    <div className="stat">
                        <strong>5★</strong>
                        <span>Customer Rating</span>
                    </div>

                </div>

            </div>


            <div className="hero-image-container">

                <div className="hero-circle"></div>

                <img
                    src={pic}
                    alt="Beautiful PawHaven puppy"
                    className="hero-image"
                />


                <div className="hero-card">

                    <div className="hero-card-icon">
                        ♥
                    </div>

                    <div>
                        <strong>Loving Companions</strong>
                        <span>Ready for their forever home</span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;