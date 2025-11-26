import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import axios from "axios";
import userImg from "../../assets/images/img.png";
import { Link } from "react-router-dom";
import { MovieContext } from "../../Context";

const ActorMovies = ({ actorMovieID }) => {
  const [actorMovies, setActorMovies] = useState([]);
  const { use, setUse } = useContext(MovieContext);

  async function getActorMovies(key) {
    let res = await axios(
      `
      https://api.themoviedb.org/3/person/${actorMovieID}/movie_credits?api_key=${key}&language=${use}`
    );
    let { data } = res;
    setActorMovies(data.cast);
  }
  useEffect(() => {
    getActorMovies(api_key);
  }, [use]);
  return (
    <div id="actorMovies">
      <div className="container">
        <div className="actorMovies">
          {actorMovies.map((el) => (
            <div className="actorMovies--block">
              {el.poster_path ? (
                <Link to={`/movieDetails/${el.id}`}>
                  <img
                    src={`https://media.themoviedb.org/t/p/w300_and_h450_bestv2/${el.poster_path}`}
                    alt="img"
                  />
                </Link>
              ) : (
                <img src={userImg} alt="user" width={450} />
              )}
              <h2>{el.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActorMovies;
