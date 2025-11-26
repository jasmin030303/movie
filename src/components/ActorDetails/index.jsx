import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api_key } from "../../API";
import { CiFacebook } from "react-icons/ci";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLink } from "react-icons/fa";
import ActorMovies from "../ActorMovies";
import { useContext } from "react";
import { MovieContext } from "../../Context";

const ActorDetails = () => {
  const [actorDetails, setActorDetails] = useState({});
  const [bio, setBio] = useState(false);
  const { actorID } = useParams();
  const { use, setUse } = useContext(MovieContext);
  console.log(actorID, "id");

  async function getActorDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/person/${actorID}?api_key=${key}&language=${use}`
    );
    let { data } = res;
    setActorDetails(data);
    console.log(res);
  }
  useEffect(() => {
    getActorDetails(api_key);
  }, []);

  return (
    <div id="actorDetails">
      <div className="container">
        <h1>ActorDetails</h1>
        <div className="actorDetails">
          <div className="actorDetails--bio">
            <img
              src={`https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${actorDetails.profile_path}`}
              alt="img"
            />
            <div className="actorDetails--bio__portfoll">
              <div className="actorDetails--bio__portfoll--text">
                <h1>{actorDetails.name}</h1>
                <h3>Биография</h3>
                <p>
                  {actorDetails.biography?.slice(
                    0,
                    bio ? actorDetails.biography.lenght : 500
                  )}
                  {""}
                  <span onClick={() => setBio(!bio)}>
                    {bio ? "Скрыт" : "Читат ещё..."}
                  </span>
                </p>
              </div>
              <h2>Известность за</h2>

              <ActorMovies actorMovieID={actorID} />
            </div>
          </div>

          <div className="actorDetails--icon">
            <a href="##">
              <CiFacebook />
            </a>
            <a href="##">
              <FaTwitter />
            </a>
            <a href="##">
              <FaInstagram />{" "}
            </a>
            <a href="##">
              <FaYoutube />
            </a>
            <span></span>
            <a href="##">
              <FaLink />
            </a>
          </div>

          <div className="actorDetails--information">
            <h2>Персональная информация</h2>
            <h3>
              Stage Name <br />
              <span>{actorDetails.name}</span>
            </h3>
            <h3>
              Известность за <br />
              <span>{actorDetails.known_for_department}</span>
            </h3>
            <h3>
              Дата рождения <br />
              <span>{actorDetails.birthday}</span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActorDetails;
