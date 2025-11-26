import React, { useContext } from "react";
import { MovieContext } from "../../Context";
import { Link } from "react-router-dom";

const Favorite = () => {
  const { favorite, setFavorite } = useContext(MovieContext);
  function deleteFavorite(item) {
    let delFav = favorite.filter((el) => {
      return el.id !== item;
    });
    setFavorite(delFav);
    localStorage.setItem("favorite", JSON.stringify(delFav)) || [];
  }
  return (
    <div id="favorite">
      <div className="container">
        <div className="favorite">
          {favorite.map((el) => (
            <div className="favorite--card" key={el.id}>
              <Link to={`/MovieDetails/${el.id}`}>
                <img
                  src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`}
                  alt="img"
                />
              </Link>
              <h2>{el.title}</h2>
              <h3>{el.release_date}</h3>
              <button onClick={() => deleteFavorite(el.id)}>x</button>
              <h4
                style={{
                  background: "black",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span>{Math.round(el.vote_average * 10)}%</span>
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
