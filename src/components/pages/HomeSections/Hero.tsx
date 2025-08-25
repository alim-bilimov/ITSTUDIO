"use client";
import Image from "next/image";
import styles from "./Hero.module.scss";
import robot from "../../images/robot.png";

export default function Hero() {
  return (
    <div className="container">
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.frame}>
          <div className={styles.heading}>
            <h1>
              ИННОВАЦИОННЫЕ ИТ-РЕШЕНИЯ
              <span>ДЛЯ ВАШЕГО БИЗНЕСА</span>
            </h1>
          </div>

          <div className={styles.grid}>
            <div className={styles.leftCard}>
              <p>
                Мы создаём современные веб-сайты, мобильные приложения и
                цифровые продукты, которые помогают нашим клиентам уверенно
                конкурировать на мировом рынке, увеличивать продажи, укреплять
                бренд, внедрять инновационные технологии, создавать уникальный
                пользовательский опыт, обеспечивать высокую скорость работы,
                надёжность и максимальный результат. Наша команда дизайнеров и
                разработчиков берёт на себя полный цикл разработки — от идеи и
                прототипа до запуска и масштабирования продукта.
              </p>

              <a className={styles.cta} href="#more">
                Узнать больше
                <span className={styles.ctaIcon} aria-hidden>
                  →
                </span>
              </a>
            </div>

            <div className={styles.center}>
              <div className={styles.robotWrap}>
                <Image
                  src={robot}
                  alt="Футуристичный робот с ноутбуком"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 520px"
                />
              </div>
            </div>

            <div className={styles.rightCard}>
              <div className={styles.projectTile} aria-hidden>
                <div />
                <div />
                <div />
                <div />
                <div className={styles.dot} />
                <div />
                <div />
                <div />
                <div />
              </div>

              <div className={styles.rightFooter}>
                <span>Проекты</span>
                <div className={styles.arrows}>
                  <button aria-label="Предыдущий">‹</button>
                  <button aria-label="Следующий">›</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
