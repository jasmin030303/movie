import axios from "axios";
import React, { useEffect, useState } from "react";
import { api_key } from "../../API";
import { useParams } from "react-router-dom";
import MovieCard from "../MovieCard";

const Search = () => {
  const [search, setSearch] = useState([]);
  let { movieName } = useParams();
  async function getSearch(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${movieName}`
    );
    let { results } = res.data;
    setSearch(results);
  }
  useEffect(() => {
    getSearch(api_key);
  }, [movieName]);

  return (
    <div id="popular">
      <div className="container">
        <div className="popular">
          {search.map((el) => (
            <MovieCard el={el} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;
