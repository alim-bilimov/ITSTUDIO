"use client";

import React from "react";
import Image from "next/image";
import logo_img from "../../images/logo_img.png";
import { FiInstagram, FiSend } from "react-icons/fi";
import { SiTelegram, SiWhatsapp, SiLinkedin } from "react-icons/si";
import Link from "next/link";

import scss from "./Footer.module.scss";

const menuLinks = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/projects", label: "Проекты" },
  { href: "/confidentiality", label: "Политика конфиденциальности" },
  { href: "/contacts", label: "Контакты", icon: true },
];

const Footer: React.FC = () => {
  return (
    <footer className={scss.Footer}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.left}>
            <Image
              className={scss.logo}
              src={logo_img}
              width={100}
              height={100}
              alt="Logo"
              priority
            />
            <p>Оставьте заявку и мы с вами свяжемся</p>
            <div className={scss.emailForm}>
              <input type="text" placeholder="Введите ваш email" />
              <button>
                <FiSend className={scss.sendIcon} />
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

          <div className={scss.right}>
            <div>
              <h3>Пункты меню</h3>
              {menuLinks.map(({ href, label }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
              {/* <a href="#">Главная</a>
              <a href="#">О компании</a>
              <a href="#">Услуги</a>
              <a href="#">Проекты</a> */}
            </div>
            <div>
              <h3>Контакты</h3>
              <a href="tel:+996706223286">+996 706 223 286</a>
              <a href="tel:+996706223286">+996 706 223 286</a>
              <a href="tel:+996706223286">+996 706 223 286</a>
              <a href="tel:+996706223286">+996 706 223 286</a>
            </div>
            <div>
              <h3>Email</h3>
              <a href="mailto:maksat0vich0002@gmail.com">
                maksat0vich0002@gmail.com
              </a>
              <h3>Адрес</h3>
              <p>г. Бишкек</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
