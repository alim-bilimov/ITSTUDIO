import React from "react";
import scss from "./OurService.module.scss";

const OurService = () => {
  return (
    <div id={scss.our_service}>
      <div className="container">
        <h1 className={scss.title}>Наши Сервисы</h1>

        <div className={scss.services}>
          <div
            className={scss.service}
            style={{ "--color": "#005CFF" } as React.CSSProperties}
          >
            <span className={scss.label}>Разработка веб-сайтов</span>
            <p>
              Создаем удобные, стильные и адаптивные сайты для любого бизнеса.
            </p>
            <div className={scss.line}></div>
            <button>Подробнее</button>
          </div>

          <div
            className={`${scss.service} ${scss.service_bottom}`}
            style={{ "--color": "#FF6A00" } as React.CSSProperties}
          >
            <span className={scss.label}>Мобильные приложения</span>
            <p>
              Разрабатываем функциональные приложения, которые покоряют
              пользователей.
            </p>
            <div className={scss.line}></div>
            <button>Подробнее</button>
          </div>

          <div
            className={scss.service}
            style={{ "--color": "#8000FF" } as React.CSSProperties}
          >
            <span className={scss.label}>
              Машинное обучение и анализ данных
            </span>
            <p>
              Внедряем интеллектуальные системы для анализа и предсказания
              данных.
            </p>
            <div className={scss.line}></div>
            <button>Подробнее</button>
          </div>

          <div
            className={`${scss.service} ${scss.service_bottom}`}
            style={{ "--color": "#00B050" } as React.CSSProperties}
          >
            <span className={scss.label}>Техническая поддержка</span>
            <p>Гарантируем стабильную работу ваших проектов 24/7.</p>
            <div className={scss.line}></div>
            <button>Подробнее</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurService;
