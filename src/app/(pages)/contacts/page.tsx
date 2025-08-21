"use client";

import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import scss from "./ContactsPage.module.scss";
import DGisMap from "../../../components/map/DGisMap";
import Image from "next/image";
import axios from "axios";
import img1 from "../../../components/images/Group.svg";
import img2 from "../../../components/images/contact_img.svg";
import img3 from "../../../components/images/watch.svg";
import inst_logo from "../../../components/images/inst_img1.svg";
import telegram_logo from "../../../components/images/telegram1_logo.svg";
import whatsapp_logo from "../../../components/images/whatsapp1_logo.svg";
import linkedin_logo from "../../../components/images/linkedin1_logo.svg";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export default function ContactsPage() {
  const [mapType, setMapType] = useState<"google" | "2gis">("google");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const TOKEN = process.env.NEXT_PUBLIC_TG_BOT_TOKEN;
  const CHATID = process.env.NEXT_PUBLIC_TG_CHAT_ID;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const messageTG = (data: FormData) => {
    return `📩 *Новая заявка с сайта*  

👤 Имя: ${data.name}  
📧 Почта: ${data.email}  
📱 Контакт: ${data.phone}  
💬 Сообщение:  
${data.message}`;
  };

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        chat_id: CHATID,
        parse_mode: "html",
        text: messageTG(data),
      });
      reset();
      setIsModalOpen(true);
    } catch (error) {}
  };

  useEffect(() => {
    if (isModalOpen) {
      const timer = setTimeout(() => {
        setIsModalOpen(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  return (
    <div className={scss.ContactsPage}>
      <div className="container">
        <h1 className={scss.title}>Наши контакты</h1>

        <div className={scss.wrapper}>
          <div className={scss.left}>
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

            <div className={scss.socials}>
              <Image src={inst_logo} alt="" />
              <Image src={telegram_logo} alt="" />
              <Image src={whatsapp_logo} alt="" />
              <Image src={linkedin_logo} alt="" />
            </div>
          </div>

          <div className={scss.right}>
            <form className={scss.form} onSubmit={handleSubmit(onSubmit)}>
              <h3>Оставьте свой номер и наши специалисты свяжутся с вами</h3>

              <div className={scss.inputGroup}>
                <input
                  {...register("name", {
                    required: "Пожалуйста, введите имя.",
                  })}
                  type="text"
                  placeholder="Ваше имя"
                  className={errors.name ? scss.errorInput : ""}
                />
                {errors.name && (
                  <p className={scss.errorMsg}>{errors.name.message}</p>
                )}
              </div>

              <div className={scss.inputGroup}>
                <input
                  {...register("email", {
                    required: "Введите вашу почту.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Некорректный формат почты.",
                    },
                  })}
                  type="email"
                  placeholder="Ваша почта"
                  className={errors.email ? scss.errorInput : ""}
                />
                {errors.email && (
                  <p className={scss.errorMsg}>{errors.email.message}</p>
                )}
              </div>

              <div className={scss.inputGroup}>
                <input
                  {...register("phone", {
                    required: "Введите номер телефона.",
                    minLength: {
                      value: 10,
                      message: "Минимум 10 символов.",
                    },
                  })}
                  type="tel"
                  placeholder="Ваш номер"
                  className={errors.phone ? scss.errorInput : ""}
                />
                {errors.phone && (
                  <p className={scss.errorMsg}>{errors.phone.message}</p>
                )}
              </div>

              <div className={scss.inputGroup}>
                <textarea
                  {...register("message", {
                    required: "Сообщение не может быть пустым.",
                  })}
                  placeholder="Сообщение"
                  className={errors.message ? scss.errorInput : ""}
                />
                {errors.message && (
                  <p className={scss.errorMsg}>{errors.message.message}</p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Отправка..." : "Отправить"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className={scss.modalOverlay}>
          <div className={scss.modal}>
            <div className={scss.modalIcon}>✔</div>
            <h2>Ваш запрос успешно отправлен.</h2>
            <p>Спасибо! Наши специалисты свяжутся с вами в ближайшее время.</p>
          </div>
        </div>
      )}
    </div>
  );
}
