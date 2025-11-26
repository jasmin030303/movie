import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { api_key } from "../../API";
import { useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const Home = () => {
  const [data, setData] = useState([]);
  async function getPopular(key) {
    let result = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=en-US&page=1`
    );
    let { data } = result;
    setData(data.results);
  }

  useEffect(() => {
    getPopular(api_key);
  }, []);

  const getColor = (percentage) => {
    if (percentage >= 70) return "#21d07a";
    if (percentage >= 40) return "#d2d531";
    return "#db2360";
  };

  return (
    <div id="home">
      <div className="container">
        <div className="home">
          {data.map((el) => (
            <div className="home--block">
              <img
                src={`https://image.tmdb.org/t/p/w220_and_h330_face/${el.poster_path}`}
                alt="img"
              />
              <div className="home--block__text">
                <div
                  className="home--block__text--rate"
                  style={{ width: 50, height: 50 }}
                >
                  <CircularProgressbar
                    value={Math.round(el.vote_average * 10)}
                    text={`${Math.round(el.vote_average * 10)}%`}
                    styles={buildStyles({
                      textColor: "black",
                      pathColor: getColor(Math.round(el.vote_average * 10)),
                      trailColor: "#204529",
                    })}
                  />
                </div>
                <h2>{el.original_title.slice(0, 10)}</h2>
                <h4>{el.release_date}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
