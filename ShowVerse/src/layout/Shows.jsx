import { NavLink, useSearchParams } from "react-router"
// import { getShows } from "../api/show"
import { useEffect, useState } from "react";
import axios from "axios";
import { ShowCard } from "../components/ShowCard";

export let Shows = () => {
    let [shows, setShows] = useState([]);

    useEffect(() => {
        let api = axios.create(
            {
                baseURL:`https://api.tvmaze.com`,
            }
          )    
        let getShows = async () => {
            try {
                 let data = await api.get(`/shows?page=0`)
       console.log(data);
       console.log(data.data);
       setShows(data.data)
            } catch (error) {
                console.log(error)
                 }
         
        }
        getShows();
    }, [])
         const [urlParams] = useSearchParams();
const currentPage = Number(urlParams.get("page") || 1);
console.log(currentPage);
        let perPageShows = shows.slice(
            (currentPage * 10) - 10, (currentPage * 10)
        )
            let page = [];   
    let totalNumOfPage = Math.ceil(shows.length / 10);
    console.log(totalNumOfPage);

    if (totalNumOfPage <= 7) {
        page.push(...Array.from({ length: totalNumOfPage }, (_, index) => index + 1));
    } else if (currentPage <= 3) {
        page.push(1, 2, 3, 4, 5, "...", totalNumOfPage);
    } else if (currentPage >= totalNumOfPage - 3) {
        page.push(
            1,
            "...",
            totalNumOfPage - 4,
            totalNumOfPage - 3,
            totalNumOfPage - 2,
            totalNumOfPage - 1,
            totalNumOfPage
        );
    } else {
        page.push(
            1,
            "...",
            currentPage - 1,
            currentPage,
            currentPage + 1,
            "...",
            totalNumOfPage
        );
    }
    
    return (
        <main className="featured page-shell">
            <div className="featured-heading">
                <p className="section-label">SHOWVERSE PICKS</p>
                <h1>Worth a watch.</h1>
            </div>
            <div className="show-grid">
                {perPageShows.map((show) => (
                    <ShowCard key={show.id} show={show} />
                ))}
            </div>
            <div className="pagination" role="group" aria-label="Pagination preview">
                <p className="pagination-count">Browse shows</p>
                <div className="pagination-controls" aria-hidden="true">
                    <NavLink to={`?page=${currentPage > 1 ? currentPage - 1 : 1}`}  className="pagination-button pagination-direction">← Previous</NavLink>
                    {
                        page.map((num, index) => {
                           return isNaN(num) ? <span key={index} className="indicatingLotsOfBtn">{num}</span> 
                : <NavLink key={index} to={`?page=${num}`} className="pagination-button">{num}</NavLink>
                        })
                    }
                    <NavLink to={`?page=${currentPage >= totalNumOfPage  ? totalNumOfPage : currentPage + 1}`} className="pagination-button pagination-direction">Next →</NavLink>
                </div>
            </div>
        </main>
    )
}
