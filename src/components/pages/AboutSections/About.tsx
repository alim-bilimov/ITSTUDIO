import React from "react";
import scss from "./About.module.scss";
import ImageAbout from "@/components/images/aboutUs_photo.png";

const About = () => {
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${ImageAbout.src})`,
      }}
      className={scss.about_section}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
        className="container"
      >
        <div className={scss.about_content}>
          <h1>О компании</h1>
          <h3>it решения</h3>
          <p>
            BitBridge — ваш партнер в мире ИТ. Мы работаем, чтобы создавать
            инновационные решения, которые помогают нашим клиентам достигать
            успеха на мировом рынке.
          </p>
          <p>
            Основанная в 2015 году наша компания изначально строилась на
            принципах надежности, технологического превосходства и ориентации на
            результат.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
