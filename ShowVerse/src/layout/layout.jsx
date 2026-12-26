import { Outlet, useNavigation } from "react-router"
import { Footer } from "./Footer"
import { Navbar } from "./Navbar"
import { ScrollRestoration } from "react-router";
import { RouteLoading } from "../components/RouteLoading";
import { SearchResultsLoading } from "../components/SearchResultsLoading";


export let Layout = () => {
    let navigation = useNavigation();
    let isLoading = navigation.state === "loading";
  console.log(navigation)

    return (
        <div className="site-layout" id="top">
            <Navbar />
            {isLoading ? (navigation.location.pathname.startsWith("/show/") ? <RouteLoading /> :
            navigation.location.pathname.startsWith("/search/shows") ? <SearchResultsLoading /> :
            navigation.location.pathname === "/" && <SearchResultsLoading />) : <Outlet />}
            <Footer />
            <ScrollRestoration />
        </div>
    )
}