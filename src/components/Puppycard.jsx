function PuppyCard({
    puppy,
    isFavorite,
    onFavorite,
    onViewDetails,
}) {
    return (
        <article className="puppy-card">

            {/* Puppy Image */}

            <div className="puppy-image-wrapper">

                <img
                    src={puppy.image}
                    alt={`${puppy.name} - ${puppy.breed}`}
                />

                {/* Favorite Button */}

                <button
                    type="button"
                    className={`favorite-button ${
                        isFavorite ? "active" : ""
                    }`}
                    onClick={() =>
                        onFavorite(puppy.id)
                    }
                    aria-label={
                        isFavorite
                            ? `Remove ${puppy.name} from favorites`
                            : `Add ${puppy.name} to favorites`
                    }
                >
                    {isFavorite ? "♥" : "♡"}
                </button>

            </div>


            {/* Puppy Information */}

            <div className="puppy-card-content">

                <h3>
                    {puppy.name}
                </h3>

                <p className="puppy-breed">
                    {puppy.breed}
                </p>

                <p className="puppy-price">
                    {puppy.price}
                </p>


                {/* Details */}

                <button
                    type="button"
                    className="puppy-details-button"
                    onClick={() =>
                        onViewDetails(puppy)
                    }
                >
                    View Details
                </button>

            </div>

        </article>
    );
}

export default PuppyCard;