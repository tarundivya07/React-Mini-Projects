import { Outlet, useNavigation } from "react-router"
import { Footer } from "./Footer"
import { Navbar } from "./Navbar"
import { ScrollRestoration } from "react-router";
import { RouteLoading } from "../components/RouteLoading";


export let Layout = () => {
    let navigation = useNavigation();
    let isLoading = navigation.state === "loading";

    return (
        <div className="site-layout" id="top">
            <Navbar />
            <Outlet />
            {isLoading && <RouteLoading /> }
            <Footer />
            <ScrollRestoration />
        </div>
    )
}