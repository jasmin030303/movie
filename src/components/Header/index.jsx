import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import headerLogo from "../../assets/images/headerLogo.svg";
import { IoIosSearch } from "react-icons/io";
import { RiMenu3Fill } from "react-icons/ri";
import { MovieContext } from "../../Context";
import { CgDarkMode } from "react-icons/cg";

const Header = () => {
  const [inputValue, setInputValue] = useState("");
  const { dark, setDark, setUse } = useContext(MovieContext);
  const nav = useNavigate();

  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <Link to={"/"}>
            <img src={headerLogo} alt="img" />
          </Link>
          <select onChange={(e) => setUse(e.target.value)}>
            <option value="en-US">US</option>
            <option value="ru-RU">RU</option>
          </select>

          <div className="header--nav">
            <a className="header--luna" onClick={() => setDark(!dark)}>
              <CgDarkMode />
            </a>
            <NavLink to={"/"}>Home</NavLink>
            <NavLink to={"/popular"}>Popular</NavLink>
            <NavLink to={"/toprated"}>Top Rated</NavLink>
            <NavLink to={"/favorite"}>Favorite</NavLink>
            <div className="header--nav__form">
              <input
                type="text"
                placeholder="Search..."
                onChange={(e) => setInputValue(e.target.value)}
                onInput={(e) => nav(`/search/${e.target.value}`)}
                value={inputValue}
              />
              <a
                onClick={() => {
                  nav(`/search/${inputValue}`);
                  setInputValue("");
                }}
              >
                <IoIosSearch />
              </a>
            </div>
          </div>
          <h1>
            <RiMenu3Fill />
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
