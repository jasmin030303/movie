import React, { useContext } from "react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import { Link } from "react-router-dom";
import { MovieContext } from "../../Context";

const MovieCard = ({ el }) => {
  const { dark } = useContext(MovieContext);
  return (
    <div
      className="popular--block"
      style={{
        border: dark ? "2px solid white" : "black",
        borderRadius: "20px",
        color: dark ? "white" : "black",
      }}
    >
      <div className="popular--block__card" key={el.id}>
        <Link to={`/MovieDetails/${el.id}`}>
          <img
            src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`}
            alt="img"
          />
        </Link>
        <h2>{el.title}</h2>
        <h3>{el.release_date}</h3>
        <div
          className="popular--block__card--link"
          style={{ width: 50, height: 100 }}
        >
          <CircularProgressbar
            value={Math.round(el.vote_average * 10)}
            text={`${Math.round(el.vote_average * 10)}%`}
            styles={buildStyles({
              pathColor: Math.round(el.vote_average * 10),
              trailColor: "green",
              textColor: dark ? "white" : "black",
            })}
          />
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
