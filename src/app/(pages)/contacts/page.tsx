"use client";

import { useEffect, useState } from "react";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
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

///dsfds

export default function ContactsPage() {
  const [mapType, setMapType] = useState<"google" | "2gis">("google");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const TOKEN = process.env.NEXT_PUBLIC_TG_BOT_TOKEN;
  const CHATID = process.env.NEXT_PUBLIC_TG_CHAT_ID;

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const messageTG = (data: FormData) =>
    `📩 *Новая заявка с сайта*  

👤 Имя: ${data.name}  
📧 Почта: ${data.email}  
📱 Контакт: ${data.phone}  
💬 Сообщение:  
${data.message}`;

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      if (!TOKEN || !CHATID) return;

      await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        chat_id: CHATID,
        parse_mode: "Markdown",
        text: messageTG(data),
      });

      reset();
      setIsModalOpen(true);
    } catch (error) {
      console.error("Ошибка отправки в Telegram:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      const timer = setTimeout(() => setIsModalOpen(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  return (
    <div className={scss.ContactsPage}>
      <div className="container">
        <h1 className={scss.title}>Наши контакты</h1>

        <div className={scss.wrapper}>
          {/* Левый блок с картой и контактами */}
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
                <Image src={img1} alt="Геоданные" />
                <h3>Геоданные</h3>
              </div>
              <div className={scss.icons_box}>
                <Image src={img2} alt="Адрес" />
                <p>г.Бишкек, ул Орозбекова 6</p>
              </div>
              <div className={scss.icons_box}>
                <Image src={img3} alt="График работы" />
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
              <Image src={inst_logo} alt="Instagram" />
              <Image src={telegram_logo} alt="Telegram" />
              <Image src={whatsapp_logo} alt="WhatsApp" />
              <Image src={linkedin_logo} alt="LinkedIn" />
            </div>
          </div>

          {/* Правый блок с формой */}
          <div className={scss.right}>
            <form className={scss.form} onSubmit={handleSubmit(onSubmit)}>
              <h3>Оставьте свой номер и наши специалисты свяжутся с вами</h3>

              {/* Имя */}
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

              {/* Email */}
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

              {/* Телефон */}
              <div className={scss.inputGroup}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: "Введите номер телефона.",
                    validate: (value) =>
                      value && value.startsWith("+")
                        ? true
                        : "Номер должен начинаться с + и содержать код страны",
                  }}
                  render={({ field }) => (
                    <PhoneInput
                      {...field}
                      defaultCountry="KG"
                      international
                      withCountryCallingCode
                      placeholder="Введите номер"
                      className={`${scss.inputCustom} ${
                        errors.phone ? scss.errorInput : ""
                      }`}
                    />
                  )}
                />
                {errors.phone && (
                  <p className={scss.errorMsg}>{errors.phone.message}</p>
                )}
              </div>

              {/* Сообщение */}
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

      {/* Модальное окно */}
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
