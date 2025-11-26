import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import MovieCard from "../MovieCard";
import { MovieContext } from "../../Context";

const TopRated = () => {
  const [rated, setRated] = useState([]);
  const [count, setCount] = useState(1);
  const { use, setUse } = useContext(MovieContext);
  async function getRated(key) {
    let result = await axios(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=${use}&page=${count}`
    );
    let { data } = result;
    setRated(data.results);
  }

  useEffect(() => {
    getRated(api_key);
  }, [count, use]);

  return (
    <section id="topRated">
      <div className="container">
        <div className="topRated">
          {rated.map((el) => (
            <MovieCard el={el} />
          ))}
        </div>
        <div className="pogination">
          <button onClick={() => setCount(count > 1 ? count - 1 : count)}>
            back
          </button>
          <h1>{count}</h1>
          <button onClick={() => setCount(count + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
};

export default TopRated;
