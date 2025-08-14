"use client";
import React, { useState, useEffect } from "react";
import scss from "./Header.module.scss";
import Image from "next/image";
import logo_img from "../../images/logo_img.png";
import call_img from "../../images/Call_img.svg";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${scss.Header} ${isVisible ? scss.visible : ""}`}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.logo}>
            <Image
              className={scss.logo_img}
              src={logo_img}
              alt="AityCraft logo"
              priority
            />
          </div>

          <button
            type="button"
            className={`${scss.burger} ${isOpen ? scss.burgerActive : ""}`}
            onClick={() => setIsOpen((s) => !s)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`${scss.menu} ${isOpen ? scss.menuActive : ""}`}>
              <a className={scss.link} href="#">
                Главная
              </a>
              <a className={scss.link} href="#">
                О компании
              </a>
              <a className={scss.link} href="#">
                Услуги
              </a>
              <a className={scss.link} href="#">
                Проекты
              </a>
              <a className={scss.link} href="#">
                <Image src={call_img} alt="" width={30} height={30} />
                Контакты
              </a>
          </nav>

          <button className={scss.header_btn}>Связаться с нами</button>
        </div>
      </div>
    </header>
  );
}
