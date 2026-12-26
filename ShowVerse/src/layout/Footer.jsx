import { NavLink } from "react-router"

export let Footer = () => {
    return (
        <footer className="site-footer" id="about">
            <section className="page-shell about-content" aria-labelledby="about-title">
                <div className="about-intro">
                    <p className="about-kicker">A LITTLE ABOUT US</p>
                    <h2 id="about-title">Your next great watch is <em>out there.</em></h2>
                    <p className="about-description">
                        ShowVerse makes it easier to find it. Explore series, search by title,
                        and get the details you need before you press play.
                    </p>
                </div>
                <aside className="about-note" aria-label="About ShowVerse">
                    <span className="about-note-label">MADE FOR THE MOMENT</span>
                    <p>Less endless scrolling. More “just one more episode.”</p>
                    <a
                        className="about-source"
                        href="https://www.tvmaze.com/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Show data by TVmaze <span aria-hidden="true">↗</span>
                    </a>
                </aside>
            </section>
            <div className="page-shell footer-content">
                <span className="footer-copy">© 2026 SHOWVERSE · MADE FOR YOUR NEXT GOOD WATCH</span>
                <NavLink className="footer-link" to="/#top">Back to top ↑</NavLink>
            </div>
        </footer>
    )
}