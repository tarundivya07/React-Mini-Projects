import { useLoaderData, useSearchParams } from "react-router";
import { useEffect } from "react";
import { ShowCard } from "../components/ShowCard";

export let SearchResultPage = () => {
    let searchResultShows = useLoaderData();
    let [searchParams] = useSearchParams();
    let query = searchParams.get("q")?.trim() || "";

    useEffect(() => {
        document.title = query ? `Search: ${query} - ShowVerse` : "Search - ShowVerse";
    }, [query]);

    return (
        <main className="search-results page-shell">
            <header className="search-results-header">
                <div>
                    <p className="search-results-label">Search archive</p>
                    <h1>{query ? `Results for "${query}"` : "Search results"}</h1>
                </div>
                <p className="search-results-count">
                    <strong>{String(searchResultShows.length).padStart(2, "0")}</strong>
                    <span>{searchResultShows.length === 1 ? "match" : "matches"}</span>
                </p>
            </header>

            {searchResultShows.length > 0 ? (
                <div className="search-results-grid">
                    {searchResultShows.map(({ show }) => (
                        <ShowCard key={show.id} show={show} />
                    ))}
                </div>
            ) : (
                <div className="search-results-empty">
                    <span aria-hidden="true">0</span>
                    <h2>No shows found</h2>
                    <p>Try another title or a broader search term.</p>
                </div>
            )}
        </main>
    )
}