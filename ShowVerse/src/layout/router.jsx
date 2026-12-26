import { createBrowserRouter, RouterProvider } from "react-router"
import { Layout } from "./layout";
import { Shows } from "./Shows";
import { getShows, searchShows, searchShowsLoader, showDetailsLoader } from "../api/show";
import { SearchSugg } from "../components/searchSugg";
import { SearchResultPage } from "./searchResultPage";
import { ShowDetails } from "./showDetails";

export let Router = () => {

    let router = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    path: '/',
            loader: getShows,
                    element: <Shows />,
                    //                    
                },
                {
                    path: "/search/shows",
                    loader: searchShowsLoader,
                    element: <SearchResultPage />
                },
                {
                    path: "/show/:showName",
                    loader: showDetailsLoader,
                    element: <ShowDetails />
                }
            ]
        }
    ]);

    return <RouterProvider router={router} />
}

