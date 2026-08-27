import aboutDog from "../assets/other/about-dog.jpg";

function About() {
    return (
        <section className="about-section" id="about">

            <div className="about-image-wrapper">

                <img
                    src={aboutDog}
                    alt="Happy PawHaven puppy"
                    className="about-image"
                />

                <div className="about-badge">
                    <strong>🐾</strong>
                    <span>Loving homes<br />start here</span>
                </div>

            </div>


            <div className="about-content">

                <p className="section-eyebrow">
                    ABOUT PAWHAVEN
                </p>

                <h2>
                    More Than Puppies,
                    <span>We Create Connections.</span>
                </h2>

                <p>
                    At PawHaven, we believe every puppy deserves
                    a loving home and every family deserves a
                    loyal companion.
                </p>

                <p>
                    We carefully connect families with happy,
                    healthy puppies while making the process
                    simple, transparent and enjoyable.
                </p>


                <div className="about-features">

                    <div>
                        <span>✓</span>
                        <strong>Healthy Puppies</strong>
                    </div>

                    <div>
                        <span>✓</span>
                        <strong>Responsible Care</strong>
                    </div>

                    <div>
                        <span>✓</span>
                        <strong>Family Focused</strong>
                    </div>

                    <div>
                        <span>✓</span>
                        <strong>Ongoing Support</strong>
                    </div>

                </div>


                <a
                    href="#contact"
                    className="about-button"
                >
                    Learn More About Us
                    <span>→</span>
                </a>

            </div>

        </section>
    );
}

export default About;