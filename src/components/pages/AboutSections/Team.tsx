"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import scss from "./Team.module.scss";
import Beks from "@/components/images/бекс.jpg";
import Image from "next/image";
import arrow_next from "@/components/images/arrow_next.svg";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
      instagram: "https://www.instagram.com/maksat0vich02/",
      linkedin: "https://www.linkedin.com/in/jumaliev-beksultan-a057a8293/",
      portfolio: "https://maksatovich02.vercel.app/",
    },
    {
      id: 2,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
      instagram: "https://www.instagram.com/maksat0vich02/",
      linkedin: "https://www.linkedin.com/in/jumaliev-beksultan-a057a8293/",
      portfolio: "https://maksatovich02.vercel.app/",
    },
    {
      id: 3,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
      instagram: "https://www.instagram.com/maksat0vich02/",
      linkedin: "https://www.linkedin.com/in/jumaliev-beksultan-a057a8293/",
      portfolio: "https://maksatovich02.vercel.app/",
    },
    {
      id: 4,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
      instagram: "https://www.instagram.com/maksat0vich02/",
      linkedin: "https://www.linkedin.com/in/jumaliev-beksultan-a057a8293/",
      portfolio: "https://maksatovich02.vercel.app/",
    },
    {
      id: 5,
      image: Beks,
      position: "Фронт-ент разработчик",
      name: "Жумалиев Бексултан",
      instagram: "https://www.instagram.com/maksat0vich02/",
      linkedin: "https://www.linkedin.com/in/jumaliev-beksultan-a057a8293/",
      portfolio: "https://maksatovich02.vercel.app/",
    },
  ];

  return (
    <div className="container">
      <section className={scss.team_section}>
        <div className={scss.container}>
          <h2 className={scss.section_title}>НАША КОМАНДА</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={15}
            slidesPerView={1}
            loop={true}
            speed={900}
            navigation={{
              nextEl: `.${scss.button_next}`,
              prevEl: `.${scss.button_prev}`,
            }}
            pagination={{ clickable: true, el: `.${scss.pagination}` }}
            breakpoints={{
                300: {
                slidesPerView: 1.2,
              },
              320: {
                slidesPerView: 1.2,
              },
              380: {
                slidesPerView: 1.5,
              },
              440: {
                slidesPerView: 1.7,
              },
              540: {
                slidesPerView: 2.2,
              },
              640: {
                slidesPerView: 2.5,
              },
              768: {
                slidesPerView: 3,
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
                    <div className={scss.socials}>
                      <Link
                        className={scss.span}
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaInstagram className={scss.icon} />
                      </Link>

                      <Link
                        className={scss.span}
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaLinkedin className={scss.icon} />
                      </Link>

                      <Link
                        className={scss.span}
                        href={member.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaExternalLinkAlt className={scss.icon_link} />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className={scss.pagination}></div>
          <button className={scss.button_next}>
            <Image src={arrow_next} alt="" />
          </button>
          <button className={scss.button_prev}>
            <Image src={arrow_next} alt="" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Team;
