import { FiArrowLeft, FiCompass, FiHome, FiTv } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router";
import { useEffect } from "react";

const QUICK_GENRES = [
    "Drama",
    "Comedy",
    "Action",
    "Thriller",
    "Science-Fiction",
    "Anime",
];

export let NotFound = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = "Page Not Found - ShowVerse";
    }, []);

    return (
        <main className="not-found-page">
            <div className="not-found-glow" aria-hidden="true" />

            <div className="not-found-shell page-shell">
                <aside className="not-found-stage" aria-hidden="true">
                    <div className="not-found-screen">
                        <div className="not-found-scanlines" />
                        <div className="not-found-screen-top">
                            <span className="not-found-channel">CH 404</span>
                            <span className="not-found-status">
                                <span className="not-found-status-dot" />
                                OFF AIR
                            </span>
                        </div>

                        <div className="not-found-code-wrap">
                            <span className="not-found-code-shadow">404</span>
                            <span className="not-found-code">404</span>
                        </div>

                        <div className="not-found-screen-bottom">
                            <span>NO SIGNAL DETECTED</span>
                            <div className="not-found-bars">
                                <span />
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>
                    </div>
                </aside>

                <section className="not-found-content" aria-labelledby="not-found-title">
                    <p className="not-found-kicker">
                        <FiTv aria-hidden="true" />
                        Off air · Route not found
                    </p>

                    <h1 id="not-found-title">This channel doesn&apos;t exist.</h1>

                    <p className="not-found-message">
                        We tuned across the entire ShowVerse catalogue, but nothing is airing at this address.
                        Check the URL or head back to the main schedule.
                    </p>

                    <div className="not-found-path" title={pathname}>
                        <span className="not-found-path-label">URL</span>
                        <code>{pathname}</code>
                    </div>

                    <div className="not-found-actions">
                        <button
                            className="not-found-btn-primary"
                            type="button"
                            onClick={() => navigate("/")}
                        >
                            <FiHome aria-hidden="true" />
                            Back to shows
                        </button>
                        <button
                            className="not-found-btn-secondary"
                            type="button"
                            onClick={() => navigate(-1)}
                        >
                            <FiArrowLeft aria-hidden="true" />
                            Go back
                        </button>
                    </div>

                    <div className="not-found-genres">
                        <p className="not-found-genres-label">
                            <FiCompass aria-hidden="true" />
                            Or tune into a genre
                        </p>
                        <div className="not-found-genre-list">
                            {QUICK_GENRES.map((genre) => (
                                <Link
                                    key={genre}
                                    to={`/shows-by-genre/${encodeURIComponent(genre)}`}
                                    className="not-found-genre-chip"
                                >
                                    {genre}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};
