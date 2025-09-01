"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaPhoneVolume, FaCheck } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import axios from "axios";
import { usePathname } from "next/navigation"; // ✅ добавлено
import scss from "./Header.module.scss";
import logo_img from "../../images/logo_img.png";

type FormData = {
  name: string;
  phone: string;
};

const PHONE_PREFIX = "+996";

const menuLinks = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/projects", label: "Проекты" },
  { href: "/contacts", label: "Контакты", icon: true },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [modal, setModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname(); // ✅ для активной ссылки

  const TOKEN = process.env.NEXT_PUBLIC_TG_BOT_TOKEN;
  const CHAT_ID = process.env.NEXT_PUBLIC_TG_CHAT_ID;

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const checkMobile = () => setIsMobile(window.innerWidth <= 770);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen || modal ? "hidden" : "auto";
  }, [isOpen, modal]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: { phone: PHONE_PREFIX },
  });

  const createTelegramMessage = (data: FormData): string => `
📞 *Заявка на звонок*  

👤 Имя: ${data.name}  
📱 Контакт: ${data.phone}`;

  const handleFormSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      if (!TOKEN || !CHAT_ID) return;

      await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        chat_id: CHAT_ID,
        parse_mode: "Markdown",
        text: createTelegramMessage(data),
      });

      reset({ name: "", phone: PHONE_PREFIX });
      setModal(false);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Ошибка отправки в Telegram:", error);
    }
  };

  const handlePhoneInputChange = (value: string): string => {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    return PHONE_PREFIX + digits.slice(0, 9);
  };

  const lockCaretPosition = (el: HTMLInputElement): void => {
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (start < PHONE_PREFIX.length || end < PHONE_PREFIX.length) {
      el.setSelectionRange(PHONE_PREFIX.length, PHONE_PREFIX.length);
    }
  };

  const handlePhoneKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    const el = e.currentTarget;
    const pos = el.selectionStart ?? 0;

    if (
      (e.key === "Backspace" && pos <= PHONE_PREFIX.length) ||
      (e.key === "Delete" && pos < PHONE_PREFIX.length)
    ) {
      e.preventDefault();
      lockCaretPosition(el);
    }

    if (e.key === "+" || (e.key.length === 1 && /\D/.test(e.key))) {
      e.preventDefault();
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const timer = setTimeout(() => setIsModalOpen(false), 3000);
    return () => clearTimeout(timer);
  }, [isModalOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowHeader(!(currentScrollY > lastScrollY && currentScrollY > 100));
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`${scss.Header} ${isVisible ? scss.visible : ""} ${
        !showHeader ? scss.hiddenHeader : ""
      }`}
    >
      <div className="container">
        <div className={scss.content}>
          <Link href="/" className={scss.logo} onClick={() => setIsOpen(false)}>
            <Image
              className={scss.logo_img}
              src={logo_img}
              alt="AityCraft logo"
              priority
            />
          </Link>

          <button
            type="button"
            className={`${scss.burger} ${isOpen ? scss.burgerActive : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          >
            <span />
            <span />
            <span />
          </button>

          {/* Menu */}
          <nav className={`${scss.menu} ${isOpen ? scss.menuActive : ""}`}>
            {menuLinks.map(({ href, label, icon }) => {
              const isActive = pathname === href; // ✅ проверка активной ссылки
              return (
                <Link
                  key={href}
                  href={href}
                  className={`${scss.link} ${isActive ? scss.active : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  {icon && <FaPhoneVolume className={scss.phoneIcon} />}
                  {label}
                </Link>
              );
            })}

            {isMobile && (
              <button
                className={scss.menu_btn}
                onClick={() => {
                  setIsOpen(false);
                  setModal(true);
                }}
              >
                Заказать звонок
              </button>
            )}

            {isMobile && (
              <div className={scss.mobile_footer}>
                <hr className={scss.divider} />
                <Link
                  href="/confidentiality"
                  className={scss.confidentiality}
                  onClick={() => setIsOpen(false)}
                >
                  Политика конфиденциальности
                </Link>
                <div className={scss.copyright}>
                  2025 © AITYCRAFT. Все права защищены
                </div>
              </div>
            )}
          </nav>

          <button className={scss.header_btn} onClick={() => setModal(true)}>
            Связаться с нами
          </button>
        </div>
      </div>

      {/* Модалки оставляем как есть */}
      {modal && (
        <div className={scss.modalOverlay} onClick={() => setModal(false)}>
          <div className={scss.modal} onClick={(e) => e.stopPropagation()}>
            <button className={scss.close} onClick={() => setModal(false)}>
              ✕
            </button>
            <div className={scss.modalIcon}>📞</div>
            <h2>Заказать звонок</h2>
            <p>Оставьте свои данные, и мы вам перезвоним</p>

            <form
              className={scss.form}
              onSubmit={handleSubmit(handleFormSubmit)}
            >
              <div className={scss.inputGroup}>
                <input
                  {...register("name", { required: "Введите имя" })}
                  type="text"
                  placeholder="Введите имя"
                  className={errors.name ? scss.errorInput : ""}
                />
                {errors.name && (
                  <p className={scss.errorMsg}>{errors.name.message}</p>
                )}
              </div>

              <div className={scss.inputGroup}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: "Введите номер телефона",
                    validate: (v) =>
                      /^\+996\d{9}$/.test(v) ||
                      "Введите номер в формате +996 XXX XXX XXX",
                  }}
                  render={({ field }) => (
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={field.value ?? PHONE_PREFIX}
                      onChange={(e) =>
                        field.onChange(handlePhoneInputChange(e.target.value))
                      }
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

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Отправка..." : "Отправить"}{" "}
                <FiSend className={scss.sendIcon} />
              </button>
            </form>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className={scss.modalOverlay}>
          <div className={scss.modal}>
            <div className={scss.modalIcon}>
              <FaCheck />
            </div>
            <h2>Ваш запрос успешно отправлен.</h2>
            <p>Спасибо! Мы свяжемся с вами в ближайшее время.</p>
          </div>
        </div>
      )}
    </header>
  );
}
