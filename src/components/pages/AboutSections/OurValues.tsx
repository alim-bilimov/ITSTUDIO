"use client";
import React from "react";
import scss from "./OurValues.module.scss";
import Image from "next/image";
import underline from "@/components/images/underline (1).svg";
import background_fon from "@/components/images/backgroud_value.svg";
import { FaHandHoldingHeart, FaLightbulb } from "react-icons/fa";
import { FaRankingStar, FaWandMagicSparkles } from "react-icons/fa6";

const data = [
  {
    id: 1,
    title: "Прозрачность и доверие",
    description:
      "Мы строим долгосрочные отношения с клиентами и партнёрами, основываясь на честности, открытости и взаимном уважении.",
    icon: <FaHandHoldingHeart />,
  },
  {
    id: 2,
    title: "Качество и инновации",
    description:
      "Мы стремимся к совершенству во всём: от дизайна до функциональности. Используя современные технологии и передовые подходы.",
    icon: <FaLightbulb />,
  },
  {
    id: 3,
    title: "Командная работа",
    description:
      "Сила нашей компании — в её людях. Мы ценим вклад каждого члена команды и верим, что только совместная работа приводит к выдающимся результатам.",
    icon: <FaRankingStar />,
  },
  {
    id: 4,
    title: "Развитие и рост",
    description:
      "Мы никогда не останавливаемся на достигнутом. Постоянное обучение, улучшение процессов и стремление к новым вершинам помогают нам быть лидерами в своей сфере.",
    icon: <FaWandMagicSparkles />,
  },
];

const OurValues = () => {
  return (
    <div className={scss.our_value}>
      <div className="container">
        <center>
          <h1>Наши ценности</h1>
        </center>
        <div className={scss.our_blocks_values}>
          {data.map((item) => (
            <div key={item.id} className={scss.our_block_value}>
              <div className={scss.circle}>
                <span className={scss.icons}>{item.icon}</span>
              </div>
              <Image
                src={background_fon}
                alt="Фон карточки"
                fill
                className={scss.fon}
                style={{ objectFit: "cover", zIndex: 0 }}
                priority
              />
              <div className={scss.overlay}></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Image
        style={{ width: "100%", height: "70px", margin: "30px 0 0 0" }}
        src={underline}
        alt=""
      />
    </div>
  );
};

export default OurValues;
