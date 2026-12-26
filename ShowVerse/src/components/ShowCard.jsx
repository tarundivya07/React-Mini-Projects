import { NavLink } from "react-router";

export let ShowCard = ({ show }) => {
    let poster = show.image?.original || show.image?.medium;
    let metadata = show.genres?.slice(0, 2).join(" / ") || show.language || "Series";

    return (
        <NavLink
            className="show-card-link"
            to={`/show/${show.name}`}
            state={{ show }}
            aria-label={`View details for ${show.name}`}
        >
            <article className="show-card">
                <div className="show-poster">
                    {poster ? (
                        <img src={poster} alt={`${show.name} poster`} />
                    ) : (
                        <div className="show-poster-fallback" role="img" aria-label={`${show.name} poster unavailable`}>
                            <span>{show.name?.charAt(0) || "?"}</span>
                            <small>No artwork</small>
                        </div>
                    )}
                    {show.rating?.average ? (
                        <span
                            className="show-card-rating"
                            aria-label={`Rating ${show.rating.average} out of 10`}
                        >
                            {show.rating.average}
                        </span>
                    ) : null}
                </div>
                <div className="show-details">
                    <h2>{show.name}</h2>
                    <p className="show-card-meta">
                        {metadata}{show.premiered ? ` · ${show.premiered.slice(0, 4)}` : ""}
                    </p>
                </div>
            </article>
        </NavLink>
    );
}
