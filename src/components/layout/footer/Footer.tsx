"use client";

import React from "react";
import Image from "next/image";
import logo_img from "../../images/logo_img.png";
import inst_logo from "../../images/inst_img.svg";
import telegram_logo from "../../images/telegram_logo.svg";
import whatsapp_logo from "../../images/whatsapp_logo.svg";
import linkedin_logo from "../../images/linkedin_logo.svg";
import scss from "./Footer.module.scss";

const Footer: React.FC = () => {
  return (
    <footer className={scss.Footer}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.left}>
            <Image
              className={scss.logo}
              src={logo_img}
              width={130}
              height={130}
              alt="Logo"
              priority
            />
            <p>Оставьте заявку и мы с вами свяжемся</p>
            <div className={scss.emailForm}>
              <input type="text" placeholder="Введите ваш email" />
              <button>➜</button>
            </div>
            <div className={scss.socials}>
              <Image src={inst_logo} width={37} height={37} alt="Instagram" />
              <Image
                src={telegram_logo}
                width={37}
                height={37}
                alt="Telegram"
              />
              <Image
                src={whatsapp_logo}
                width={37}
                height={37}
                alt="WhatsApp"
              />
              <Image
                src={linkedin_logo}
                width={37}
                height={37}
                alt="LinkedIn"
              />
            </div>
          </div>

          <div className={scss.right}>
            <div>
              <h3>Пункты меню</h3>
              <a href="#">Главная</a>
              <a href="#">О компании</a>
              <a href="#">Услуги</a>
              <a href="#">Проекты</a>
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
