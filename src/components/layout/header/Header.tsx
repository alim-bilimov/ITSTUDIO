"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import scss from "./Header.module.scss";
import logo_img from "../../images/logo_img.png";
import call_img from "../../images/Call_img.svg";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${scss.Header} ${isVisible ? scss.visible : ""}`}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.logo}>
            <Link href="/">
              <Image
                className={scss.logo_img}
                src={logo_img}
                alt="AityCraft logo"
                priority
              />
            </Link>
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
            <Link className={scss.link} href="/">
              Главная
            </Link>
            <Link className={scss.link} href="/about">
              О компании
            </Link>
            <Link className={scss.link} href="/services">
              Услуги
            </Link>
            <Link className={scss.link} href="/projects">
              Проекты
            </Link>
            <Link className={scss.link} href="/contacts">
              <Image src={call_img} alt="Контакты" width={30} height={30} />
              Контакты
            </Link>
          </nav>

          <button className={scss.header_btn}>Связаться с нами</button>
        </div>
      </div>
    </header>
  );
}
