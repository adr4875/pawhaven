import { useState } from "react";
import puppies from "../data/Puppies";
import PuppyCard from "./Puppycard";
import business from "../config/business";

function PuppySection() {
    const [activeFilter, setActiveFilter] = useState("All Puppies");
    const [favorites, setFavorites] = useState([]);
    const [selectedPuppy, setSelectedPuppy] = useState(null);

    const filters = [
        "All Puppies",
        "Poodles",
        "Cavapoos",
        "Maltipoos",
        "Small Breeds",
    ];

    // FILTER PUPPIES
    const filteredPuppies = puppies.filter((puppy) => {
        if (activeFilter === "All Puppies") {
            return true;
        }

        if (activeFilter === "Poodles") {
            return puppy.breed.includes("Poodle");
        }

        if (activeFilter === "Cavapoos") {
            return puppy.breed === "Cavapoo";
        }

        if (activeFilter === "Maltipoos") {
            return puppy.breed === "Maltipoo";
        }

        if (activeFilter === "Small Breeds") {
            return [
                "Toy Poodle",
                "Miniature Poodle",
                "Cavapoo",
                "Maltipoo",
                "Shih Tzu",
                "Pomeranian",
                "French Bulldog",
            ].includes(puppy.breed);
        }

        return true;
    });

    // FAVORITES
    const toggleFavorite = (puppyId) => {
        setFavorites((currentFavorites) => {
            if (currentFavorites.includes(puppyId)) {
                return currentFavorites.filter(
                    (id) => id !== puppyId
                );
            }

            return [...currentFavorites, puppyId];
        });
    };

    // EMAIL
    const emailPuppy = (puppy) => {
        const subject = encodeURIComponent(
            `I'm interested in ${puppy.name}`
        );

        const body = encodeURIComponent(
            `Hello PawHaven,

I'm interested in ${puppy.name}, the ${puppy.breed}.

Could you please provide more information about this puppy?

Thank you.`
        );

        window.location.href =
            `mailto:${business.email}?subject=${subject}&body=${body}`;
    };

    // WHATSAPP
    const whatsappPuppy = (puppy) => {
        const message = encodeURIComponent(
            `Hello PawHaven,

I'm interested in ${puppy.name}, the ${puppy.breed}.

Could you please provide more information about this puppy?

Thank you.`
        );

        const whatsappURL =
            `https://wa.me/${business.whatsapp}?text=${message}`;

        window.open(whatsappURL, "_blank");
    };

    return (
        <>
            <section
                className="puppies-section"
                id="puppies"
            >
                {/* HEADING */}

                <div className="section-heading">
                    <div>
                        <p className="section-eyebrow">
                            OUR PUPPIES
                        </p>

                        <h2>
                            Meet Your New
                            <span>Best Friend</span>
                        </h2>
                    </div>

                    <p className="section-description">
                        Explore our selection of adorable,
                        loving puppies looking for their
                        forever homes.
                    </p>
                </div>


                {/* FILTERS */}

                <div className="puppy-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            className={`filter-button ${
                                activeFilter === filter
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setActiveFilter(filter)
                            }
                        >
                            {filter}
                        </button>
                    ))}
                </div>


                {/* COUNT */}

                <p className="puppy-count">
                    Showing {filteredPuppies.length}{" "}
                    {filteredPuppies.length === 1
                        ? "puppy"
                        : "puppies"}
                </p>


                {/* PUPPY GRID */}

                <div className="puppy-grid">
                    {filteredPuppies.length > 0 ? (
                        filteredPuppies.map((puppy) => (
                            <PuppyCard
                                key={puppy.id}
                                puppy={puppy}
                                isFavorite={favorites.includes(
                                    puppy.id
                                )}
                                onFavorite={toggleFavorite}
                                onViewDetails={
                                    setSelectedPuppy
                                }
                            />
                        ))
                    ) : (
                        <div className="no-puppies">
                            <span>🐾</span>

                            <h3>
                                No puppies found
                            </h3>

                            <p>
                                Check another category to
                                see our available puppies.
                            </p>
                        </div>
                    )}
                </div>


                {/* VIEW ALL */}

                <div className="view-all-container">
                    <button
                        className="view-all-button"
                        onClick={() =>
                            setActiveFilter("All Puppies")
                        }
                    >
                        View All Puppies
                        <span>→</span>
                    </button>
                </div>
            </section>


            {/* PUPPY MODAL */}

            {selectedPuppy && (
                <div
                    className="puppy-modal-overlay"
                    onClick={() =>
                        setSelectedPuppy(null)
                    }
                >
                    <div
                        className="puppy-modal"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >

                        {/* CLOSE */}

                        <button
                            className="modal-close"
                            onClick={() =>
                                setSelectedPuppy(null)
                            }
                        >
                            ✕
                        </button>


                        {/* IMAGE */}

                        <img
                            src={selectedPuppy.image}
                            alt={`${selectedPuppy.name} - ${selectedPuppy.breed}`}
                            className="modal-image"
                        />


                        {/* CONTENT */}

                        <div className="modal-content">

                            <p className="modal-eyebrow">
                                PAWHAVEN PUPPY
                            </p>

                            <h2>
                                {selectedPuppy.name}
                            </h2>

                            <p className="modal-breed">
                                {selectedPuppy.breed}
                            </p>


                            {/* DETAILS */}

                            <div className="modal-details">

                                <div>
                                    <span>Gender</span>

                                    <strong>
                                        {selectedPuppy.gender}
                                    </strong>
                                </div>

                                <div>
                                    <span>Age</span>

                                    <strong>
                                        {selectedPuppy.age}
                                    </strong>
                                </div>

                                <div>
                                    <span>Price</span>

                                    <strong>
                                        {selectedPuppy.price}
                                    </strong>
                                </div>

                            </div>


                            <p className="modal-description">
                                {selectedPuppy.name} is a
                                beautiful{" "}
                                {selectedPuppy.breed} looking
                                for a loving forever home.
                            </p>


                            {/* CONTACT BUTTONS */}

                            <div className="modal-contact-buttons">

                                <button
                                    type="button"
                                    className="modal-contact-button"
                                    onClick={() =>
                                        emailPuppy(
                                            selectedPuppy
                                        )
                                    }
                                >
                                    Email About{" "}
                                    {selectedPuppy.name}
                                    <span>→</span>
                                </button>


                                <button
                                    type="button"
                                    className="modal-whatsapp-button"
                                    onClick={() =>
                                        whatsappPuppy(
                                            selectedPuppy
                                        )
                                    }
                                >
                                    WhatsApp
                                    <span>↗</span>
                                </button>

                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default PuppySection;