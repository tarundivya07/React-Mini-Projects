import { useLoaderData, useParams } from "react-router";
import { ShowCard } from "../components/ShowCard";

export let GenreShows = () => {
    const shows = useLoaderData();
    const { genre = "" } = useParams();
    const filteredShows = shows.filter((show) =>
        show.genres?.some(
            (showGenre) => showGenre.toLowerCase() === genre.toLowerCase()
        )
    );

    return (
        <main className="search-results page-shell">
            <header className="search-results-header">
                <div>
                    <p className="search-results-label">Browse by genre</p>
                    <h1>{genre}</h1>
                </div>
                <p className="search-results-count">
                    <strong>{String(filteredShows.length).padStart(2, "0")}</strong>
                    <span>{filteredShows.length === 1 ? "show" : "shows"}</span>
                </p>
            </header>

            {filteredShows.length > 0 ? (
                <div className="search-results-grid">
                    {filteredShows.map((show) => (
                        <ShowCard key={show.id} show={show} />
                    ))}
                </div>
            ) : (
                <div className="search-results-empty">
                    <span aria-hidden="true">0</span>
                    <h2>No shows found in this genre</h2>
                    <p>Try another genre from the header.</p>
                </div>
            )}
        </main>
    );
};