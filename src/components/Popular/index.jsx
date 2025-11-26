import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import axios from "axios";
import MovieCard from "../MovieCard";
import { MovieContext } from "../../Context";
import { use } from "react";
// import { Zoom } from "react-icons/";

const Popular = () => {
  const [popular, setPopular] = useState([]);
  const [count, setCount] = useState(1);
  const { use, dark } = useContext(MovieContext);

  async function getPopular(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=${use}&page=${count}`
    );
    let { data } = res;
    setPopular(data.results);
  }

  useEffect(() => {
    getPopular(api_key);
  }, [count, use]);

  return (
    <div id="popular">
      <div className="container">
        <div className="popular">
          <div
            className="popular--block"
            style={{ border: !dark ? "2px solid white" : "2px solid black" }}
          >
            {popular.map((el) => (
              <MovieCard el={el} />
            ))}
          </div>
        </div>
        <div className="pogination">
          <button onClick={() => setCount(count > 1 ? count - 1 : count)}>
            back
          </button>
          <h1>{count}</h1>
          <button onClick={() => setCount(count + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default Popular;
