import { useLoaderData, useParams } from "react-router";
import { useEffect } from "react";
import { ShowCard } from "../components/ShowCard";
import { Pagination } from "../components/Pagination";

export let GenreShows = () => {
    const shows = useLoaderData();
    const { genre = "" } = useParams();
    const filteredShows = shows.filter((show) =>
        show.genres?.some(
            (showGenre) => showGenre.toLowerCase() === genre.toLowerCase()
        )
    );

    useEffect(() => {
        document.title = genre ? `${genre} Shows - ShowVerse` : "Genre Shows - ShowVerse";
    }, [genre]);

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
            <Pagination shows = {filteredShows} containerClassName="search-results-grid" />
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