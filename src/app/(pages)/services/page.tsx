"use client";
import scss from "./ServicesPage.module.scss";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeInUpSlide = (direction = "left") => ({
  hidden: { opacity: 0, y: 20, x: direction === "left" ? -30 : 30 },
  visible: { opacity: 1, y: 0, x: 0 },
});

export default function ServicesPage() {
  const stairsItems = [
    "Веб-проекты",
    "Мобильные приложения",
    "Электронная коммерция (E-commerce)",
    "Брендинг и дизайн",
    "Коммуникации",
    "Цифровой маркетинг",
  ];

  const lastBlocks = [
    {
      title: "Веб-проекты",
      bg: "rgba(14, 70, 199, 1)",
      text: "Мы создаем сайты для самых разных сфер бизнеса, помогая улучшить взаимодействие с клиентами и делая их опыт более удобным и приятным.",
    },
    {
      title: "Моб. приложения",
      bg: "#7baeff",
      text: "Наши мобильные приложения упрощают повседневные задачи пользователей. Мы разрабатываем удобные решения, которые помогают экономить время и делают жизнь проще.",
    },
    {
      title: "(E-commerce)",
      bg: "#a57bff",
      text: "Мы создаем интернет-магазины и платформы, которые легко интегрируются в повседневную жизнь. Наши проекты помогают пользователям находить и приобретать товары максимально удобно.",
    },
    {
      title: "Брендинг и дизайн",
      bg: "#ff7449",
      text: "Мы разрабатываем визуальный стиль и идеи, которые подчеркивают уникальность брендов. Наша цель — сделать бренды узнаваемыми и близкими их аудитории.",
    },
    {
      title: "Коммуникации",
      bg: "#2d2d2d",
      text: "Мы помогаем брендам рассказать их историю так, чтобы она нашла отклик у их аудитории. Простые и понятные идеи, представленные в яркой форме, помогают выделиться.",
    },
    {
      title: "Цифровой маркетинг",
      bg: "#d3ff3e",
      text: "Мы предлагаем инструменты и подходы, которые помогают брендам быть заметными, привлекать внимание своей аудитории и достигать своих целей.",
    },
  ];

  return (
    <div className={scss.ServicesPage}>
      <div className="container">
        <div className={scss.content}>
          <motion.h1
            className={scss.service_title}
            initial="hidden"
            animate="visible"
            variants={fadeInUpSlide("left")}
            transition={{ duration: 0.6 }}
          >
            Наши услуги — это комплексные решения, которые помогают вашему
            бизнесу развиваться
          </motion.h1>

          <div className={scss.stairs}>
            {stairsItems.map((title, index) => (
              <motion.div
                key={index}
                className={scss.block}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUpSlide(index % 2 === 0 ? "left" : "right")}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <h2>{title}</h2>
                <Image
                  src="/service.svg"
                  alt="service"
                  width={47}
                  height={47}
                />
              </motion.div>
            ))}
          </div>

          <div className={scss.last_section}>
            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpSlide("left")}
              transition={{ duration: 0.6 }}
            >
              Наши услуги — это комплексные решения,
            </motion.h1>

            <div className={scss.box_display}>
              {lastBlocks.map((item, index) => (
                <motion.div
                  key={index}
                  className={scss.last_block}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUpSlide(index % 2 === 0 ? "left" : "right")}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div style={{ background: item.bg }} className={scss.box}>
                    <h2>{item.title}</h2>
                    <Image
                      src="/service.svg"
                      alt="service"
                      width={47}
                      height={47}
                    />
                  </div>
                  <div className={scss.last_text}>
                    <p>{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
