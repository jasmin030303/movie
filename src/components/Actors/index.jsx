import axios from "axios";
import React, { useEffect, useState } from "react";
import { api_key } from "../../API";
import userImg from "../../assets/images/img.png";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../../Context";

const Actors = ({ kinoId }) => {
  const [actors, setActors] = useState([]);
  const { use, setUse } = useContext(MovieContext);
  async function getActors(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${kinoId}/credits?api_key=${key}&language=${use}`
    );
    let { cast } = res.data;
    setActors(cast);
  }

  useEffect(() => {
    getActors(api_key);
  }, [use]);

  console.log(actors);

  return (
    <div id="actors">
      <div className="container">
        <h1>ACTORS</h1>
        <div className="actors">
          {actors.map((el) => (
            <div className="actors--card" key={el.id}>
              {el.profile_path ? (
                <Link to={`/movieDetails/actorDetails/${el.id}`}>
                  <img
                    src={`https://media.themoviedb.org/t/p/w276_and_h350_face/${el.profile_path}`}
                    alt=""
                  />
                </Link>
              ) : (
                <img src={userImg} alt="user" width={350} />
              )}

              <h2>{el.name}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Actors;
