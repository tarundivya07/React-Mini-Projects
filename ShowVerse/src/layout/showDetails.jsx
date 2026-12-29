import { FiArrowLeft, FiCalendar, FiClock, FiGlobe, FiStar } from "react-icons/fi";
import { NavLink, useLoaderData, useNavigate } from "react-router";
import { useEffect } from "react";

export let ShowDetails = () => {
    const show = useLoaderData();
    const navigate = useNavigate();
    const seasons = show?._embedded?.seasons || [];
    const episodes = show?._embedded?.episodes || [];

    useEffect(() => {
        document.title = show?.name ? `${show.name} - ShowVerse` : "ShowVerse";
    }, [show?.name]);

    if (!show) {
        return (
            <main className="show-detail show-detail-empty page-shell">
                <p className="show-detail-kicker">No result</p>
                <h1>We could not find this show.</h1>
                <button className="show-detail-back" type="button" onClick={() => navigate(-1)}>
                    <FiArrowLeft aria-hidden="true" /> Back to shows
                </button>
            </main>
        );
    }

    const year = show.premiered ? show.premiered.slice(0, 4) : "TBA";
    const rating = show.rating?.average ? show.rating.average.toFixed(1) : "NR";
    const network = show.network?.name || show.webChannel?.name || "Independent";
    const country = show.network?.country?.name || show.webChannel?.country?.name;
    const runtime = show.averageRuntime || show.runtime;
    const summary = show.summary?.replace(/<[^>]*>/g, "") ||
        "A story worth discovering. Explore this series and find out what makes it stand out.";

    return (
        <main className="show-detail">
            <section className="show-detail-hero">
                {show.image?.original || show.image?.medium ? (
                    <img
                        className="show-detail-backdrop"
                        src={show.image.original || show.image.medium}
                        alt=""
                        aria-hidden="true"
                    />
                ) : null}
                <div className="show-detail-backdrop-shade" />

                <div className="show-detail-hero-inner page-shell">
                    <button className="show-detail-back" type="button" onClick={() => navigate(-1)}>
                        <FiArrowLeft aria-hidden="true" /> Back to shows
                    </button>

                    <div className="show-detail-layout">
                        <div className="show-detail-poster">
                            {show.image?.original || show.image?.medium ? (
                                <img src={show.image.original || show.image.medium} alt={`${show.name} poster`} />
                            ) : (
                                <div className="show-detail-poster-fallback">{show.name}</div>
                            )}
                        </div>

                        <div className="show-detail-copy">
                            {show.genres?.length ? (
                                <p className="show-detail-kicker">{show.genres.slice(0, 3).join(" / ")}</p>
                            ) : (
                                <p className="show-detail-kicker">Featured series</p>
                            )}
                            <h1>{show.name}</h1>

                            <div className="show-detail-meta" aria-label="Show information">
                                <span><FiCalendar aria-hidden="true" /> {year}</span>
                                {runtime ? <span><FiClock aria-hidden="true" /> {runtime} min</span> : null}
                                <span><FiGlobe aria-hidden="true" /> {country || network}</span>
                            </div>

                            <p className="show-detail-summary">{summary}</p>

                            <div className="show-detail-actions">
                                {show.officialSite ? (
                                    <a className="show-detail-primary" href={show.officialSite} target="_blank" rel="noreferrer">
                                        Official website
                                    </a>
                                ) : (
                                    <button className="show-detail-primary" type="button" disabled>
                                        Official website
                                    </button>
                                )}
                                <div className="show-detail-rating" aria-label={`Rating ${rating} out of 10`}>
                                    <FiStar aria-hidden="true" />
                                    <strong>{rating}</strong>
                                    <small>/10</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="show-detail-facts page-shell" aria-label="Series facts">
                <article>
                    <span>Network</span>
                    <strong>{network}</strong>
                </article>
                <article>
                    <span>Schedule</span>
                    <strong>
                        {show.schedule?.days?.length
                            ? `${show.schedule.days.join(", ")}${show.schedule.time ? ` · ${show.schedule.time}` : ""}`
                            : "Varies"}
                    </strong>
                </article>
                <article>
                    <span>Type</span>
                    <strong>{show.type || "Series"}</strong>
                </article>
                <article>
                    <span>Premiered</span>
                    <strong>{show.premiered || "TBA"}</strong>
                </article>
            </section>

            <section className="show-episodes page-shell" aria-labelledby="show-episodes-title">
                <header className="show-episodes-heading">
                    <div>
                        <p className="show-detail-kicker">The episode guide</p>
                        <h2 id="show-episodes-title">Seasons &amp; episodes</h2>
                    </div>
                    <p className="show-episodes-count">
                        <strong>{seasons.length}</strong> {seasons.length === 1 ? "season" : "seasons"}
                        <span aria-hidden="true"> / </span>
                        <strong>{episodes.length}</strong> {episodes.length === 1 ? "episode" : "episodes"}
                    </p>
                </header>

                {seasons.length ? (
                    <div className="show-season-list">
                        {seasons.map((season, index) => {
                            const seasonEpisodes = episodes
                                .filter((episode) => Number(episode.season) === Number(season.number))
                                .sort((first, second) => (first.number || 0) - (second.number || 0));
                            const seasonLabel = season.number === 0
                                ? "Specials"
                                : season.name || `Season ${season.number}`;
                            const seasonDates = [season.premiereDate, season.endDate].filter(Boolean);

                            return (
                                <details className="show-season" key={season.id || season.number} open={index === 0}>
                                    <summary className="show-season-summary">
                                        <span className="show-season-number">
                                            {season.number === 0 ? "SP" : String(season.number).padStart(2, "0")}
                                        </span>
                                        <span className="show-season-name">
                                            <strong>{seasonLabel}</strong>
                                            <small>
                                                {seasonEpisodes.length} {seasonEpisodes.length === 1 ? "episode" : "episodes"}
                                                {seasonDates.length ? ` · ${seasonDates.join(" — ")}` : ""}
                                            </small>
                                        </span>
                                        <span className="show-season-toggle" aria-hidden="true" />
                                    </summary>

                                    {seasonEpisodes.length ? (
                                        <div className="show-episode-list">
                                            {seasonEpisodes.map((episode) => {
                                                const episodeLabel = `S${String(episode.season).padStart(2, "0")}E${String(episode.number || 0).padStart(2, "0")}`;
                                                const episodeSummary = episode.summary?.replace(/<[^>]*>/g, "").trim();
                                                const episodeMeta = [
                                                    episode.airdate,
                                                    episode.runtime ? `${episode.runtime} min` : null,
                                                ].filter(Boolean);

                                                return (
                                                    <article className="show-episode" key={episode.id}>
                                                        <div className="show-episode-art">
                                                            {episode.image?.medium ? (
                                                                <img src={episode.image.medium} alt="" loading="lazy" />
                                                            ) : (
                                                                <span>{episodeLabel}</span>
                                                            )}
                                                        </div>
                                                        <div className="show-episode-info">
                                                            <div className="show-episode-title">
                                                                <span>{episodeLabel}</span>
                                                                <h3>{episode.name || `Episode ${episode.number}`}</h3>
                                                            </div>
                                                            {episodeMeta.length ? (
                                                                <p className="show-episode-meta">{episodeMeta.join(" · ")}</p>
                                                            ) : null}
                                                            {episodeSummary ? (
                                                                <p className="show-episode-summary">{episodeSummary}</p>
                                                            ) : null}
                                                        </div>
                                                    </article>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <p className="show-season-empty">Episode details are not available for this season.</p>
                                    )}
                                </details>
                            );
                        })}
                    </div>
                ) : (
                    <div className="show-episodes-empty">
                        Season and episode information is not available for this show.
                    </div>
                )}
            </section>
        </main>
    );
}