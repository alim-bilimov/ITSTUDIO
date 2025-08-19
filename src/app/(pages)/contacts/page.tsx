"use client";
import { useState } from "react";
import scss from "./ContactsPage.module.scss";
import DGisMap from "../../../components/map/DGisMap";
import Image from "next/image";

import img1 from "../../../components/images/Group.svg";
import img2 from "../../../components/images/contact_img.svg";
import img3 from "../../../components/images/watch.svg";
import inst_logo from "../../../components/images/inst_img1.svg";
import telegram_logo from "../../../components/images/telegram1_logo.svg";
import whatsapp_logo from "../../../components/images/whatsapp1_logo.svg";
import linkedin_logo from "../../../components/images/linkedin1_logo.svg";

export default function ContactsPage() {
  const [mapType, setMapType] = useState<"google" | "2gis">("google");

  return (
    <div className={scss.ContactsPage}>
      <div className="container">
        <h1 className={scss.title}>Наши контакты</h1>

        <div className={scss.wrapper}>
          {/* ЛЕВАЯ СТОРОНА */}
          <div className={scss.left}>
            {/* Карта */}
            <div className={scss.mapWrapper}>
              {mapType === "google" ? (
                <iframe
                  src="https://www.google.com/maps?q=42.8746,74.5698&z=15&output=embed"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <DGisMap lat={42.8746} lng={74.5698} zoom={15} />
              )}
            </div>

            {/* Контакты */}
            <div className={scss.contactBlock}>
              <div className={scss.icons_box}>
                <Image src={img1} alt="" />
                <h3>Геоданные</h3>
              </div>
              <div className={scss.icons_box}>
                <Image src={img2} alt="" />
                <p>г.Бишкек, ул Орозбекова 6</p>
              </div>
              <div className={scss.icons_box}>
                <Image src={img3} alt="" />
                <p>График работы: 10:00-20:00</p>
              </div>
            </div>

            {/* Кнопки переключения карты */}
            <div className={scss.switcher}>
              <button
                onClick={() => setMapType("google")}
                className={mapType === "google" ? scss.active : ""}
              >
                Google
              </button>
              <button
                onClick={() => setMapType("2gis")}
                className={mapType === "2gis" ? scss.active : ""}
              >
                2ГИС
              </button>
            </div>

            {/* Соцсети */}
            <div className={scss.socials}>
              <Image src={inst_logo} alt="" />
              <Image src={telegram_logo} alt="" />
              <Image src={whatsapp_logo} alt="" />
              <Image src={linkedin_logo} alt="" />
            </div>
          </div>

          {/* ПРАВАЯ СТОРОНА */}
          <div className={scss.right}>
            <form className={scss.form}>
              <h3>Оставьте свой номер и наши специалисты свяжутся с вами</h3>
              <input type="text" placeholder="Ваше имя" />
              <input type="email" placeholder="Ваша почта" />
              <input type="tel" placeholder="Ваш номер" />
              <textarea placeholder="Сообщение" />
              <button type="submit">Отправить</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
