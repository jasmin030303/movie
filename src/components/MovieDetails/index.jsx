import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api_key } from "../../API";
import axios from "axios";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import Actors from "../Actors";
import Videos from "../Videos";
import { RxListBullet } from "react-icons/rx";
import { FaHeart } from "react-icons/fa";
import { HiBookmark } from "react-icons/hi";
import { GoDotFill } from "react-icons/go";
import { MovieContext } from "../../Context";

const MovieDetails = () => {
  const [details, setDetails] = useState({});
  const { use, favorite, setFavorite } = useContext(MovieContext);
  let { movieID } = useParams();

  async function addToFavorite(item) {
    let localRes = JSON.parse(localStorage.getItem("favorite")) || [];
    let res = [...localRes, item];
    localStorage.setItem("favorite", JSON.stringify(res)) || [];
    setFavorite(res);
  }

  async function getMovieDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${movieID}?api_key=${key}&language=${use}`
    );
    let { data } = res;
    setDetails(data);
  }
  useEffect(() => {
    window.scroll(0, 0);
    getMovieDetails(api_key);
  }, [use]);

  let {
    title,
    release_date,
    runtime,
    tagline,
    genres,
    vote_average,
    overview,
  } = details;

  return (
    <>
      <div
        id="movieDetails"
        style={{
          backgroundImage: `url(https:media.themoviedb.org/t/p/w1920_and_h800_multi_faces/${details.backdrop_path})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          width: "100%",
          minHeight: "80vh",
        }}
      >
        <div className="bgMovieDetails">
          <div className="container">
            <div
              className="movieDetails"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                gap: "20px",
                marginTop: "30px",
                width: "100%",
                height: "400px",
                background: "rgba(137, 43, 226, 0.445)",
                borderRadius: "20px",
              }}
            >
              <div className="movieDetails--card">
                <img
                  src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${details.poster_path}`}
                  alt="img"
                  style={{
                    width: "250px",
                    marginLeft: "20px",
                    borderRadius: "8px",
                  }}
                />
              </div>
              
              <div
                className="movieDetails--block"
                style={{
                  display: "flex",
                  alignItems: "start",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h1 style={{ color: "white" }}>
                  {title}({String(release_date).slice(0, 4)})
                </h1>
                <i>
                  <h2 style={{ color: "white", fontWeight: "400" }}>
                    "{tagline}"
                  </h2>
                </i>
                <h4 style={{ color: "gray" }}>
                  {String(release_date).replaceAll("-", "/")} {<GoDotFill />}
                  {genres?.[0].name},{genres?.[1].name}
                  {runtime}
                </h4>
                <div
                  className="movieDetails--rate"
                  style={{ width: 50, height: 100 }}
                >
                  <CircularProgressbar
                    value={Math.round(vote_average * 10)}
                    text={`${Math.round(vote_average * 10)}%`}
                    styles={buildStyles({
                      textColor: "black",
                      pathColor: Math.round(vote_average * 10),
                      trailColor: "#204529",
                    })}
                  />
                </div>

                <div
                  className="movieDetails--block__link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "20px",
                  }}
                >
                  {""}
                  <Link
                    style={{
                      color: "white",
                      width: "50px",
                      height: "50px",
                      borderRadius: "33px",
                      background: "black",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      // marginTop: "25px"
                    }}
                  >
                    <RxListBullet />
                  </Link>
                  <a
                    style={{
                      color: "white",
                      width: "50px",
                      height: "50px",
                      borderRadius: "33px",
                      background: "black",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onClick={() => addToFavorite(details)}
                  >
                    <FaHeart />
                  </a>
                  <Link
                    style={{
                      color: "white",
                      width: "50px",
                      height: "50px",
                      borderRadius: "33px",
                      background: "black",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <HiBookmark />
                  </Link>
                </div>
                <h2 style={{ color: "white", fontSize: "19px" }}>{overview}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Actors kinoId={movieID} />

      <Videos videoId={movieID} />
      {/* <ActorsVideos actorsVideosID={movieID}/> */}
    </>
  );
};

export default MovieDetails;
