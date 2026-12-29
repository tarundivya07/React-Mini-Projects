import { FiAlertTriangle, FiArrowLeft, FiRefreshCw } from "react-icons/fi";
import { isRouteErrorResponse, useNavigate, useRevalidator, useRouteError } from "react-router";
import { useEffect } from "react";

export let ShowDetailsError = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const revalidator = useRevalidator();
    const status = isRouteErrorResponse(error) ? error.status : error?.response?.status;
    const isNotFound = status === 404;

    useEffect(() => {
        document.title = isNotFound ? "Show Not Found - ShowVerse" : "Show Error - ShowVerse";
    }, [isNotFound]);

    return (
        <main className="show-detail show-detail-error">
            <div className="show-error-shell page-shell">
                <div className="show-error-number" aria-hidden="true">
                    {isNotFound ? "404" : "ERR"}
                </div>

                <section className="show-error-content" aria-labelledby="show-error-title">
                    <p className="show-error-kicker">
                        <FiAlertTriangle aria-hidden="true" />
                        {isNotFound ? "Missing from the catalogue" : "The signal was interrupted"}
                    </p>
                    <h1 id="show-error-title">
                        {isNotFound ? "We couldn't find that show." : "We couldn't load this show."}
                    </h1>
                    <p className="show-error-message">
                        {isNotFound
                            ? "We couldn't find a series matching that name. Check the spelling or browse the shows we have on file."
                            : "Something went wrong while retrieving the show details. Give it another try in a moment."}
                    </p>

                    <div className="show-error-actions">
                        <button
                            className="show-error-retry"
                            type="button"
                            onClick={() => revalidator.revalidate()}
                            disabled={revalidator.state === "loading"}
                        >
                            <FiRefreshCw aria-hidden="true" />
                            {revalidator.state === "loading" ? "Trying again..." : "Try again"}
                        </button>
                        <button className="show-error-home" type="button" onClick={() => navigate(-1)}>
                            <FiArrowLeft aria-hidden="true" />
                            Back to shows
                        </button>
                    </div>

                    {status ? <p className="show-error-code">REQUEST STATUS · {status}</p> : null}
                </section>
            </div>
        </main>
    );
};
