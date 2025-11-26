import axios from "axios";
import React, { useEffect, useState } from "react";
import { api_key } from "../../API";

const Videos = ({ videoId }) => {
  const [movie, setMovie] = useState([]);
  const [add, setAdd] = useState(3);

  async function getVideo(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${videoId}/videos?api_key=${key}&language=en-US`
    );
    let { data } = res;
    setMovie(data.results);
  }

  useEffect(() => {
    getVideo(api_key);
  }, []);

  return (
    <div id="video">
      <div className="container">
        <h1>Video</h1>
        <div className="video">
          {movie.slice(0, add).map((el, idx) => (
            <div className="video--block">
              <iframe
                src={`https://www.youtube.com/embed/${el.key}`}
                key={idx}
                width="400px"
                height="300px"
                gap="20px"
              ></iframe>
            </div>
          ))}
        </div>
        <center>
          <button onClick={() => setAdd(add < movie.length ? add + 3 : 3)}>
            {add < movie.length ? "More..." : "Close"}
          </button>
        </center>
      </div>
    </div>
  );
};

export default Videos;
