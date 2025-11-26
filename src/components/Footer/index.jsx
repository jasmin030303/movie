import React from "react";
import logo from "../../assets/images/logo2.png";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer">
          <div className="footer--teg">
            <img src={logo} alt="img" width={150} />
            <button>ВСТУПИТЬ В СООБЩЕСТВО</button>
          </div>

          <div className="footer--card">
            <a href="##">ГЛАВНОЕ</a>
            <a href="##">О ТМДВ</a>
            <a href="##">Связыват с нами</a>
            <a href="##">API Documentation</a>
            <a href="##">Статус системы</a>
          </div>

          <div className="footer--block">
            <a href="##">УЧАСТВУЙТЕ</a>
            <a href="##">Библия редакторов</a>
            <a href="##">Добавить новый фильм</a>
            <a href="##">Добавить новый сериал</a>
          </div>

          <div className="footer--link">
            <a href="##">СООБЩЕСТВО</a>
            <a href="##">Руководства</a>
            <a href="##">Обсуждения</a>
            <a href="##">Доска</a>
          </div>

          <div className="footer--image">
            <a href="##">О ПРВАВЕ</a>
            <a href="##">Условия</a>
            <a href="##">API Правила использования</a>
            <a href="##">Политика конфиденциаль...</a>
            <a href="##">DMCA Plicy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
