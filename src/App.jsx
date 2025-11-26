import { Link, Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Popular from "./components/Popular";
import TopRated from "./components/TopRated";
import Home from "./components/Home";
import MovieDetails from "./components/MovieDetails";
// import { useState } from "react";
import MovieCard from "./components/MovieCard";
import ActorsDetails from "./components/ActorDetails";
import ActorDetails from "./components/ActorDetails";
import Videos from "./components/Videos";
import ActorMovies from "./components/ActorMovies";
import ActorsVideos from "./components/ActorsVideos";
import Search from "./components/Search";
import { useContext } from "react";
import { MovieContext } from "./Context";
import Favorite from "./components/Favorite";

function App() {
  const { dark } = useContext(MovieContext);
  let routers = [
    {
      id: 1,
      Link: "/",
      element: <Hero />,
    },
    {
      id: 2,
      Link: "/home",
      element: <Home />,
    },
    {
      id: 3,
      Link: "/toprated",
      element: <TopRated />,
    },
    {
      id: 4,
      Link: "/popular",
      element: <Popular />,
    },
    {
      id: 5,
      Link: "/movieDetails/:movieID",
      element: <MovieDetails />,
    },
    {
      id: 6,
      Link: "/movieDetails/actorDetails/:actorID",
      element: <ActorDetails />,
    },
    {
      id: 7,
      Link: "/movieDetails/actorDetails/actorMovies/:actorMovieID",
      element: <ActorMovies />,
    },
    {
      id: 8,
      Link: "/movieDetails/actorDetails/actorsVideos/actorMovies/:actorsVideosID",
      element: <ActorsVideos />,
    },
    {
      id: 9,
      Link: "/search/:movieName",
      element: <Search />,
    },
    {
      id: 10,
      Link: "/favorite",
      element: <Favorite />,
    },
  ];
  return (
    <div
      className="app"
      style={{
        background: !dark ? "white" : "#000",
        color: !dark ? "black" : "white",
      }}
    >
      <Header />
      <Routes>
        {routers.map((el) => (
          <Route path={el.Link} element={el.element} key={el.id} />
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
