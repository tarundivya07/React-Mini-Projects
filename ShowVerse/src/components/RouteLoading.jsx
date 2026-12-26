export let RouteLoading = () => (
    <main className="route-loading page-shell" aria-busy="true" aria-live="polite">
        <div className="route-loading-heading">
            <span className="route-loading-kicker">SHOWVERSE / NOW LOADING</span>
            <h1>Curating your next watch<span>.</span></h1>
            <p>Just a moment while we bring the details into focus.</p>
        </div>

        <div className="route-loading-feature" aria-hidden="true">
            <div className="route-loading-poster">
                <span className="route-loading-poster-mark">S</span>
            </div>
            <div className="route-loading-copy">
                <div className="route-loading-line route-loading-line-short" />
                <div className="route-loading-line route-loading-line-title" />
                <div className="route-loading-meta">
                    <i /><i /><i />
                </div>
                <div className="route-loading-paragraph">
                    <i /><i /><i /><i />
                </div>
                <div className="route-loading-action" />
            </div>
        </div>

        <div className="route-loading-status">
            <span className="route-loading-indicator" />
            <span>Gathering the good stuff</span>
        </div>
    </main>
);
