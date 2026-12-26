export let SearchResultsLoading = () => (
    <main className="search-results search-results-loading page-shell" aria-busy="true" aria-live="polite">
        <header className="search-results-header">
            <div>
                <p className="search-results-label">Search archive</p>
                <h1>Finding your next watch<span>.</span></h1>
            </div>
            <p className="search-results-loading-status">Searching the catalogue</p>
        </header>

        <div className="search-results-grid" aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => (
                <article className="search-loading-card" key={index}>
                    <div className="search-loading-poster" />
                    <div className="search-loading-details">
                        <span />
                        <span />
                    </div>
                </article>
            ))}
        </div>
    </main>
);
