import business from "../config/business";
import contactDog from "../assets/other/contact-dog.jpg";

function Contact() {
    const emailSubject = encodeURIComponent(
        "PawHaven Puppy Inquiry"
    );

    const emailBody = encodeURIComponent(
        "Hello PawHaven,\n\nI am interested in learning more about your puppies.\n\nPlease get back to me with more information.\n\nThank you."
    );

    return (
        <section
            className="contact-section"
            id="contact"
        >
            <div className="contact-content">

                <p className="section-eyebrow">
                    GET IN TOUCH
                </p>

                <h2>
                    Ready To Meet
                    <span>Your New Best Friend?</span>
                </h2>

                <p>
                    Have questions about one of our puppies?
                    We'd love to hear from you and help you
                    find the right companion.
                </p>

                <div className="contact-buttons">

                    {/* EMAIL BUTTON */}

                    <a
                        href={`mailto:${business.email}?subject=${emailSubject}&body=${emailBody}`}
                        className="contact-main-button"
                    >
                        Email Us
                        <span>→</span>
                    </a>


                    {/* WHATSAPP BUTTON */}

                    <a
                        href={`https://wa.me/${business.whatsapp}`}
                        className="whatsapp-button"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        WhatsApp Us
                        <span>↗</span>
                    </a>

                </div>

            </div>


            <div className="contact-image-wrapper">

                <img
                    src={contactDog}
                    alt="PawHaven puppy"
                />

                <div className="contact-paw">
                    🐾
                </div>

            </div>

        </section>
    );
}

export default Contact;