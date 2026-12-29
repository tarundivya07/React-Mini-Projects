import { NavLink, useLoaderData, useSearchParams } from "react-router"
import { useEffect } from "react";
// import { getShows } from "../api/show"
import { ShowCard } from "../components/ShowCard";
import { Pagination } from "../components/Pagination";

export let Shows = () => {
    let data = useLoaderData()
    console.log("shows page data ", data);
    let shows = data;

    useEffect(() => {
        document.title = "ShowVerse";
    }, []);

        
    
    return (
        <main className="featured page-shell">
            <div className="featured-heading">
                <p className="section-label">SHOWVERSE PICKS</p>
                <h1>Worth a watch.</h1>
            </div>
          <Pagination shows = {shows} containerClassName="show-grid"/>
        </main>
    )
}
