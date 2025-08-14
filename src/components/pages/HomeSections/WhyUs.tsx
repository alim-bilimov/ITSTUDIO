import React from "react";
import scss from "./WhyUs.module.scss";
import Image from "next/image";
import underline from "@/../public/underline (1).svg";
import whyUsBlock from "@/../public/whyUsBlock1.svg";
import whyUsBlock2 from "@/../public/whyUsBlock2.svg";
import whyUsBlock3 from "@/../public/whyUsBlock3.svg";
import whyUsBlock4 from "@/../public/whyUsBlock4.svg";

const WhyUs = () => {
  return (
    <div id={scss.whyUs}>
      <center className={scss.whyUstitle}>
        <h1 className={scss.title}>Почему выбирают нас?</h1>
        <Image className={scss.underline} src={underline} alt="" />
      </center>
      <div className="container">
        <div className={scss.whyUs}>
          <div className={scss.whyUsBlock}>
            <h2>Индивидуальный подход</h2>
            <p>Каждый проект создается с учетом ваших уникальных требований</p>
            <Image src={whyUsBlock} alt="" />
          </div>
          <div className={scss.whyUsBlock}>
            <h2>Опытная команда</h2>
            <p>10+ лет в ИТ-индустрии и множество успешных проектов.</p>
            <Image src={whyUsBlock2} alt="" />
          </div>{" "}
          <div className={scss.whyUsBlock}>
            <h2>Индивидуальный подход</h2>
            <p>Каждый проект создается с учетом ваших уникальных требований</p>
            <Image src={whyUsBlock3} alt="" />
          </div>{" "}
          <div className={scss.whyUsBlock}>
            <h2>Индивидуальный подход</h2>
            <p>Каждый проект создается с учетом ваших уникальных требований</p>
            <Image src={whyUsBlock4} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyUs;
