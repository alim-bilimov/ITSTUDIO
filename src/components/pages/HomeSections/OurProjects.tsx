"use client";
import React from "react";
import scss from "./OurProjects.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import visite_site_icon from "@/components/images/visit_site.svg";
import projectPhoto from "@/components/images/projectPhoto.png";

const data = [
  { id: 1, image: projectPhoto, name_project: "Онлайн-магазин" },
  { id: 2, image: projectPhoto, name_project: "Корпоративный сайт" },
  { id: 3, image: projectPhoto, name_project: "Мобильное приложение" },
  { id: 4, image: projectPhoto, name_project: "CRM система" },
  { id: 5, image: projectPhoto, name_project: "Платформа для обучения" },
];

const OurProjects = () => (
  <section id={scss.our_projects}>
    <div className="container">
      <div className={scss.our_projects}>
        <h1 className={scss.title}>Наши последние проекты</h1>

        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={2.8}
          loop={true}
          speed={3000}
          pagination={{
            clickable: true,
            el: `.${scss.pagination}`,
          }}
          autoplay={{
            delay: 2000,
            // pauseOnMouseEnter: true,
            disableOnInteraction: false, // продолжает листать после ручного свайпа
          }}
          className={scss.cards}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.5 },
          }}
        >
          {data.map(({ id, image, name_project }) => (
            <SwiperSlide key={id}>
              <div className={scss.card}>
                <Image src={image} alt={name_project} />
                <div className={scss.overlay}>
                  <div className={scss.top}>
                    <span>2024</span>
                  </div>
                  <div className={scss.bottom}>
                    <button>{name_project}</button>
                    <button className={scss.arrowBtn}>
                      Посетить сайт
                      <Image
                        className={scss.visit_icon}
                        src={visite_site_icon}
                        alt="icon"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={scss.pagination}></div>
      </div>
    </div>
  </section>
);

export default OurProjects;
