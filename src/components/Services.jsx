import deliveryIcon from "../assets/services/delivery.png";
import groomingIcon from "../assets/services/grooming.png";
import healthCheckIcon from "../assets/services/health-check.png";
import healthyNutritionIcon from "../assets/services/healthy-nutrition.png";
import vaccinatedIcon from "../assets/services/vaccinated.png";
import vetVerifiedIcon from "../assets/services/vet-verified.png";

const services = [
    {
        id: 1,
        title: "Health Checks",
        description: "Every puppy receives a health check before joining their new family.",
        image: healthCheckIcon,
    },

    {
        id: 2,
        title: "Vaccinations",
        description: "We keep track of important vaccinations and puppy care.",
        image: vaccinatedIcon,
    },

    {
        id: 3,
        title: "Vet Verified",
        description: "Our puppies receive professional veterinary attention.",
        image: vetVerifiedIcon,
    },

    {
        id: 4,
        title: "Healthy Nutrition",
        description: "We focus on proper nutrition to support healthy puppy development.",
        image: healthyNutritionIcon,
    },

    {
        id: 5,
        title: "Grooming",
        description: "Our puppies receive appropriate grooming and care.",
        image: groomingIcon,
    },

    {
        id: 6,
        title: "Safe Delivery",
        description: "We help arrange safe transportation for your new companion.",
        image: deliveryIcon,
    },
];


function Services() {

    return (
        <section className="services-section" id="services">

            <div className="services-heading">

                <p className="section-eyebrow">
                    WHY PAWHAVEN
                </p>

                <h2>
                    Care That Goes
                    <span>Beyond The Purchase.</span>
                </h2>

                <p>
                    From their first health check to the moment
                    they meet their new family, we put puppy
                    wellbeing first.
                </p>

            </div>


            <div className="services-grid">

                {services.map((service) => (

                    <article
                        className="service-card"
                        key={service.id}
                    >

                        <div className="service-icon">

                            <img
                                src={service.image}
                                alt=""
                            />

                        </div>

                        <h3>
                            {service.title}
                        </h3>

                        <p>
                            {service.description}
                        </p>

                    </article>

                ))}

            </div>

        </section>
    );
}

export default Services;