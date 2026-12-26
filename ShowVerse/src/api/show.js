import axios from "axios"
import { useSearchParams } from "react-router";

let api = axios.create(
  {
      baseURL:`https://api.tvmaze.com`,
  }
)    

export async function getShows(){
          let data = await api.get(`/shows?page=0`)
       console.log(data);
       console.log(data.data);
          return data;
}
export async function searchShows(searchQuery){
          let data = await api.get(`/search/shows?q=${searchQuery}`)
       console.log("search Data......function",data);
       console.log("search Data......function",data.data);
          return data.data;
}
export async function searchShowsLoader({ request }){
           const url = new URL(request.url);
  const searchQuery = url.searchParams.get("q");
          console.log(searchQuery);
          return searchShows(searchQuery);
}
export async function showDetailsLoader( {params} ){
          let data = await api.get(`/singlesearch/shows?q=${params.showName}&embed[]=seasons&embed[]=episodes`)
          console.log(data);
          return data.data;
}