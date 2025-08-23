"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import scss from "./Header.module.scss";
import logo_img from "../../images/logo_img.png";
import call_img from "../../images/Call_img.svg";

const menuLinks = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/projects", label: "Проекты" },
  { href: "/contacts", label: "Контакты", icon: call_img },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={`${scss.Header} ${isVisible ? scss.visible : ""}`}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.logo}>
            <Link href="/" onClick={handleLinkClick}>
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
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={scss.link}
                onClick={handleLinkClick}
              >
                {link.icon && (
                  <Image
                    src={link.icon}
                    alt={link.label}
                    width={30}
                    height={30}
                  />
                )}
                {link.label}
              </Link>
            ))}
          </nav>

          <button className={scss.header_btn}>Связаться с нами</button>
        </div>
      </div>
    </header>
  );
}
