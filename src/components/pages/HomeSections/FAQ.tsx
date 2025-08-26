import { useState } from "react";
import scss from "./FAQ.module.scss";
import { motion, AnimatePresence } from "framer-motion";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (index: any) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const faqList = [
    {
      question: "Какие услуги предоставляет ваша студия?",
      answer: [
        "Разработка веб-сайтов и мобильных приложений.",
        "Создание Telegram-ботов и CRM-систем.",
        "Интеграция платёжных систем и API.",
        "Поддержка и сопровождение проектов.",
      ],
    },
    {
      question: "Сколько времени занимает разработка проекта?",
      answer: [
        "Срок зависит от сложности проекта:",
        "• Лендинг — 1-2 недели.",
        "• Корпоративный сайт — 3-5 недель.",
        "• Мобильное приложение — от 1 до 3 месяцев.",
      ],
    },
    {
      question: "Сколько стоит разработка сайта или приложения?",
      answer: [
        "Стоимость зависит от сложности и объёма проекта.",
        "Мы составляем индивидуальное коммерческое предложение после обсуждения всех деталей.",
      ],
    },
    {
      question: "Вы работаете с зарубежными клиентами?",
      answer: [
        "Да, мы сотрудничаем с клиентами по всему миру.",
        "Предоставляем удобные способы оплаты и общаемся на русском и английском языках.",
      ],
    },
    {
      question: "Можно ли вносить правки в проект после сдачи?",
      answer: [
        "Конечно!",
        "Мы предоставляем гарантийный период на исправление багов.",
        "Также можно заключить договор на техническую поддержку и развитие проекта.",
      ],
    },

    {
      question: "Как происходит оплата?",
      answer: [
        "Обычно оплата делится на несколько этапов:",
        "1. Предоплата — после согласования проекта.",
        "2. Промежуточные платежи — поэтапно.",
        "3. Финальный расчёт — после сдачи проекта.",
      ],
    },

    {
      question: "Какие технологии вы используете?",
      answer: [
        "Мы применяем современные технологии:",
        "• Frontend: React, Next.js, Vue.",
        "• Backend: Node.js, Express, NestJS.",
        "• Базы данных: PostgreSQL, MongoDB, Firebase.",
        "• CI/CD, Docker и современные DevOps-практики.",
      ],
    },
    {
      question: "Как начать сотрудничество?",
      answer: [
        "Оставьте заявку на сайте или напишите нам в Telegram.",
        "Мы обсудим ваш проект, предложим решения и подготовим смету.",
        "После согласования заключаем договор и приступаем к работе.",
      ],
    },
  ];

  return (
    <div className={scss.FAQ}>
      <div className="container">
        <div className={scss.content}>
          <h2 className={scss.title}>Часто задаваемые вопросы (FAQ)</h2>{" "}
          <div className={scss.faq_center}>
            <motion.div className={scss.faq_list}>
              {faqList.map((item, index) => (
                <motion.div
                  key={index}
                  className={scss.faq_item}
                  onClick={() => toggle(index)}
                  variants={itemVariants}
                >
                  <div className={scss.question}>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={openIndex === index ? "minus" : "plus"}
                        className={scss.plus}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {openIndex === index ? "−" : "+"}{" "}
                      </motion.span>{" "}
                    </AnimatePresence>{" "}
                    <span className={scss.question_span}>{item.question}</span>{" "}
                  </div>
                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className={scss.answer} style={{ paddingTop: 10 }}>
                          {" "}
                          {Array.isArray(item.answer) && (
                            <ul>
                              {item.answer.map((line, i) => (
                                <li key={i}>{line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FAQ;
