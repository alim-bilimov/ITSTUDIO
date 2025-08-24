"use client";

import { useEffect, useState } from "react";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import scss from "./ContactsPage.module.scss";
import DGisMap from "../../../components/map/DGisMap";
import axios from "axios";
// Импорт иконок из react-icons
import { FaMapMarkerAlt, FaEnvelope, FaClock, FaCheck } from "react-icons/fa";
import { FiInstagram, FiSend } from "react-icons/fi";
import { SiTelegram, SiWhatsapp, SiLinkedin } from "react-icons/si";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type MapType = "google" | "2gis";

const PHONE_PREFIX = "+996";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps?q=42.8746,74.5698&z=15&output=embed";
const MAP_COORDINATES = { lat: 42.8746, lng: 74.5698, zoom: 15 };

export default function ContactsPage() {
  const [mapType, setMapType] = useState<MapType>("google");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const TOKEN = process.env.NEXT_PUBLIC_TG_BOT_TOKEN;
  const CHAT_ID = process.env.NEXT_PUBLIC_TG_CHAT_ID;

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: { phone: PHONE_PREFIX },
  });

  const createTelegramMessage = (data: FormData): string => {
    return `📩 *Новая заявка с сайта*  

👤 Имя: ${data.name}  
📧 Почта: ${data.email}  
📱 Контакт: ${data.phone}  
💬 Сообщение:  
${data.message}`;
  };

  const handleFormSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      if (!TOKEN || !CHAT_ID) return;

      await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        chat_id: CHAT_ID,
        parse_mode: "Markdown",
        text: createTelegramMessage(data),
      });

      reset({
        name: "",
        email: "",
        phone: PHONE_PREFIX,
        message: "",
      });

      setIsModalOpen(true);
    } catch (error) {
      console.error("Ошибка отправки в Telegram:", error);
    }
  };

  const handlePhoneInputChange = (value: string): string => {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    digits = digits.slice(0, 9);
    return PHONE_PREFIX + digits;
  };

  const lockCaretPosition = (element: HTMLInputElement): void => {
    const start = element.selectionStart ?? 0;
    const end = element.selectionEnd ?? 0;

    if (start < PHONE_PREFIX.length || end < PHONE_PREFIX.length) {
      element.setSelectionRange(PHONE_PREFIX.length, PHONE_PREFIX.length);
    }
  };

  const handlePhoneKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    const element = event.currentTarget;
    const position = element.selectionStart ?? 0;

    if (
      (event.key === "Backspace" && position <= PHONE_PREFIX.length) ||
      (event.key === "Delete" && position < PHONE_PREFIX.length)
    ) {
      event.preventDefault();
      lockCaretPosition(element);
    }

    if (event.key === "+" || (event.key.length === 1 && /\D/.test(event.key))) {
      event.preventDefault();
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
          {/* Левый блок с картой и контактной информацией */}
          <div className={scss.left}>
            <div className={scss.mapWrapper}>
              {mapType === "google" ? (
                <iframe
                  src={GOOGLE_MAPS_URL}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <DGisMap
                  lat={MAP_COORDINATES.lat}
                  lng={MAP_COORDINATES.lng}
                  zoom={MAP_COORDINATES.zoom}
                />
              )}
            </div>

            <div className={scss.contactBlock}>
              <div className={scss.icons_box}>
                <FaMapMarkerAlt className={scss.icon} />
                <h3>Геоданные</h3>
              </div>
              <div className={scss.icons_box}>
                <FaMapMarkerAlt className={scss.icon} />
                <p>г.Бишкек, ул Орозбекова 6</p>
              </div>
              <div className={scss.icons_box}>
                <FaClock className={scss.icon} />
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
              <a href="#" aria-label="Instagram">
                <FiInstagram className={scss.socialIcon} />
              </a>
              <a href="#" aria-label="Telegram">
                <SiTelegram className={scss.socialIcon} />
              </a>
              <a href="#" aria-label="WhatsApp">
                <SiWhatsapp className={scss.socialIcon} />
              </a>
              <a href="#" aria-label="LinkedIn">
                <SiLinkedin className={scss.socialIcon} />
              </a>
            </div>
          </div>

          {/* Правый блок с формой обратной связи */}
          <div className={scss.right}>
            <form
              className={scss.form}
              onSubmit={handleSubmit(handleFormSubmit)}
            >
              <h3>Оставьте свой номер и наши специалисты свяжутся с вами</h3>

              {/* Поле для имени */}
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

              {/* Поле для email */}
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

              {/* Поле для телефона */}
              <div className={scss.inputGroup}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: "Введите номер телефона.",
                    validate: (value) =>
                      /^\+996\d{9}$/.test(value)
                        ? true
                        : "Введите номер в формате +996 XXX XXX XXX",
                  }}
                  render={({ field }) => (
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={field.value ?? PHONE_PREFIX}
                      onChange={(e) => {
                        field.onChange(handlePhoneInputChange(e.target.value));
                      }}
                      onFocus={(e) => lockCaretPosition(e.currentTarget)}
                      onClick={(e) => lockCaretPosition(e.currentTarget)}
                      onKeyDown={handlePhoneKeyDown}
                      placeholder="+996 ___ ___ ___"
                      className={errors.phone ? scss.errorInput : ""}
                    />
                  )}
                />

                {errors.phone && (
                  <p className={scss.errorMsg}>{errors.phone.message}</p>
                )}
              </div>

              {/* Поле для сообщения */}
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
                {isSubmitting ? "Отправка..." : "Отправить"}{" "}
                <FiSend className={scss.sendIcon} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Модальное окно подтверждения отправки */}
      {isModalOpen && (
        <div className={scss.modalOverlay}>
          <div className={scss.modal}>
            <div className={scss.modalIcon}>
              <FaCheck />
            </div>
            <h2>Ваш запрос успешно отправлен.</h2>
            <p>Спасибо! Наши специалисты свяжутся с вами в ближайшее время.</p>
          </div>
        </div>
      )}
    </div>
  );
}
