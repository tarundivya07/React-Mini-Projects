import { NavLink } from "react-router"

export let SearchSugg = ({ searchResultShows }) => {
    return (
        <div className="search-suggestions" role="listbox" aria-label="Show suggestions">
            <div className="search-suggestions-heading">
                <span>{searchResultShows.length === 0 ? "No result" : searchResultShows.length === 1 ? "Result" : "Results"}</span>
                <span className="search-suggestions-count">{searchResultShows.length}</span>
            </div>
            <div className="search-suggestions-list">
                {searchResultShows.map(({ show }) => (
                    <NavLink key={show.id} to={`/show/${show.name}`} state={{show: show}} onClick={() => {setSearchQuery('')}}>
                    <div className="search-suggestion" key={show.id} role="option" aria-selected="false">
                        <div className="search-suggestion-poster">
                            {show.image?.medium ? (
                                <img src={show.image.medium} alt="" />
                            ) : (
                                <span aria-hidden="true">{show.name?.charAt(0) || "?"}</span>
                            )}
                        </div>
                        <div className="search-suggestion-details">
                            <span className="search-suggestion-title">{show.name}</span>
                            <span className="search-suggestion-meta">
                                {show.genres?.length ? show.genres.slice(0, 2).join(" · ") : show.language || "Series"}
                            </span>
                        </div>
                        {show.rating?.average && (
                            <span className="search-suggestion-rating" aria-label={`Rating ${show.rating.average}`}>
                                <span aria-hidden="true">★</span> {show.rating.average}
                            </span>
                        )}
                    </div>
</NavLink>

                ))}
            </div>
        </div>
    )
}