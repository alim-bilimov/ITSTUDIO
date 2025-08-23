"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import scss from "./Team.module.scss";
import Beks from "@/components/images/бекс.jpg";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
    },
    {
      id: 2,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
    },
    {
      id: 3,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
    },
    {
      id: 4,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
    },
  ];

  return (
    <section className={scss.team_section}>
      <div className={scss.container}>
        <h2 className={scss.section_title}>НАША КОМАНДА</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          className={scss.team_swiper}
        >
          {teamMembers.map((member) => (
            <SwiperSlide key={member.id}>
              <div className={scss.team_card}>
                <div className={scss.member_image}>
                  <img
                    src={member.image.src}
                    alt={member.name}
                    className={scss.member_photo}
                  />
                </div>
                <div className={scss.member_info}>
                  <h3 className={scss.member_name}>{member.name}</h3>
                  <p className={scss.member_position}>{member.position}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Team;
