"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaPhoneVolume, FaCheck, FaXmark, FaBars } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import axios from "axios";
import { usePathname } from "next/navigation";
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
  const [modalType, setModalType] = useState<"form" | "success" | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname();

  const TOKEN = process.env.NEXT_PUBLIC_TG_BOT_TOKEN;
  const CHAT_ID = process.env.NEXT_PUBLIC_TG_CHAT_ID;

  // Scroll + mobile resize
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 50);
      const currentScrollY = window.scrollY;
      setShowHeader(!(currentScrollY > lastScrollY && currentScrollY > 100));
      setLastScrollY(currentScrollY);
    };

    const checkMobile = () => {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  // Блокировка body при открытом меню/модалке
  useEffect(() => {
    const lock = isOpen || modalType !== null;
    document.body.style.overflow = lock ? "hidden" : "auto";
    document.body.style.touchAction = lock ? "none" : "auto";
  }, [isOpen, modalType]);

  // Закрытие success-модалки через 3 сек
  useEffect(() => {
    if (modalType === "success") {
      const timer = setTimeout(() => setModalType(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [modalType]);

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
      setModalType("success");
    } catch (error) {
      console.error("Ошибка отправки в Telegram:", error);
    }
  };

  // Input helpers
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

          {/* Бургер */}
          <button
            type="button"
            className={scss.burger}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>

          {/* Menu */}
          <nav className={`${scss.menu} ${isOpen ? scss.menuActive : ""}`}>
            <div className={scss.menu_content}>
              {menuLinks.map(({ href, label, icon }) => {
                const isActive = pathname === href;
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
                    setModalType("form");
                  }}
                >
                  Заказать звонок
                </button>
              )}
            </div>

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

          <button
            className={scss.header_btn}
            onClick={() => setModalType("form")}
          >
            Связаться с нами
          </button>
        </div>
      </div>

      {/* Модалки */}
      {modalType === "form" && (
        <div className={scss.modalOverlay} onClick={() => setModalType(null)}>
          <div className={scss.modal} onClick={(e) => e.stopPropagation()}>
            <button className={scss.close} onClick={() => setModalType(null)}>
              <FaXmark />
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

      {modalType === "success" && (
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
