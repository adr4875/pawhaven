import reviewerOne from "../assets/testimonials/reviewer-1.jpg";
import reviewerTwo from "../assets/testimonials/reviewer-2.jpg";
import reviewerThree from "../assets/testimonials/reviewer-3.jpg";

const testimonials = [
    {
        id: 1,
        name: "Emily Carter",
        location: "California",
        image: reviewerOne,
        text: "PawHaven made finding our puppy such a wonderful experience. Everything was simple and professional.",
    },
    {
        id: 2,
        name: "Sophie Williams",
        location: "Texas",
        image: reviewerTwo,
        text: "Our little companion has completely changed our home. The PawHaven team was helpful throughout.",
    },
    {
        id: 3,
        name: "Jessica Brown",
        location: "Florida",
        image: reviewerThree,
        text: "Beautiful puppies and a very smooth experience. We absolutely love our new family member!",
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section">

            <div className="testimonials-heading">
                <p className="section-eyebrow">
                    HAPPY FAMILIES
                </p>

                <h2>
                    Loved By
                    <span>Families Everywhere.</span>
                </h2>
            </div>

            <div className="testimonials-grid">

                {testimonials.map((testimonial) => (
                    <article
                        className="testimonial-card"
                        key={testimonial.id}
                    >
                        <div className="stars">
                            ★★★★★
                        </div>

                        <p className="testimonial-text">
                            "{testimonial.text}"
                        </p>

                        <div className="reviewer">

                            <img
                                src={testimonial.image}
                                alt={testimonial.name}
                            />

                            <div>
                                <strong>
                                    {testimonial.name}
                                </strong>

                                <span>
                                    {testimonial.location}
                                </span>
                            </div>

                        </div>
                    </article>
                ))}

            </div>

        </section>
    );
}

export default Testimonials;