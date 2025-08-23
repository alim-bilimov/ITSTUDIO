"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./not-found.module.scss";
import robotImg from "../components/images/robot-404.png";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ошибка 404: Страница не найдена</h1>
      <p className={styles.text}>
        Кажется, что-то пошло не так. Но мы поможем вам найти нужную информацию!
      </p>

      <Link href="/" className={styles.button}>
        Вернуться на главную
      </Link>

      <div className={styles.imageWrapper}>
        <Image src={robotImg} alt="Ошибка 404" priority />
      </div>
    </div>
  );
}
