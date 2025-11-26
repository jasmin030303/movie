import React, { useEffect, useState } from "react";
import { MovieContext } from ".";

const RootContext = ({ children }) => {
  const [dark, setDark] = useState(false);
  const [use, setUse] = useState("en-EN");
  const [favorite, setFavorite] = useState([]);

  function getFavotite() {
    let res = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(res);
  }
  useEffect(() => {
    getFavotite();
  }, []);
  return (
    <MovieContext.Provider
      value={{
        dark,
        use,
        favorite,
        setFavorite,
        setUse,
        setDark,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default RootContext;
