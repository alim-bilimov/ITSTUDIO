export default function ProjectsPage() {
  return (
    <div>
      <h1>Projects</h1>
    </div>
  );
}

// components/Hero.tsx
// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import styles from "./ProjectsPage.module.scss";

// interface TeamMember {
//   id: number;
//   name: string;
//   position: string;
//   image: string;
// }

// const Hero = () => {
//   const teamMembers: TeamMember[] = [
//     {
//       id: 1,
//       name: "Алексей Петров",
//       position: "Главный разработчик",
//       image: "/team/team1.jpg",
//     },
//     {
//       id: 2,
//       name: "Мария Иванова",
//       position: "Дизайнер UX/UI",
//       image: "/team/team2.jpg",
//     },
//     {
//       id: 3,
//       name: "Дмитрий Сидоров",
//       position: "Менеджер проектов",
//       image: "/team/team3.jpg",
//     },
//     {
//       id: 4,
//       name: "Екатерина Волкова",
//       position: "Frontend-разработчик",
//       image: "/team/team4.jpg",
//     },
//   ];

//   const [currentMemberIndex, setCurrentMemberIndex] = useState(0);
//   const [fade, setFade] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setFade(false);
//       setTimeout(() => {
//         setCurrentMemberIndex((prevIndex) =>
//           prevIndex === teamMembers.length - 1 ? 0 : prevIndex + 1
//         );
//         setFade(true);
//       }, 500);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [teamMembers.length]);

//   const currentMember = teamMembers[currentMemberIndex];

//   return (
//     <section className={styles.hero}>
//       <div className={styles.container}>
//         <div className={styles.content}>
//           <h1 className={styles.title}>Исследуйте будущее MotionWeb</h1>
//           <p className={styles.description}>
//             Давайте исследуем и разработаем ваш опыт работы с Motion Web.
//           </p>
//           <button className={styles.button}>Давайте начнем!</button>

//           <div className={styles.stats}>
//             <div className={styles.statItem}>
//               <span className={styles.statNumber}>290K+</span>
//               <span className={styles.statLabel}>Запросы</span>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.statNumber}>40K+</span>
//               <span className={styles.statLabel}>Пользователи</span>
//             </div>
//             <div className={styles.statItem}>
//               <span className={styles.statNumber}>72K+</span>
//               <span className={styles.statLabel}>Запросов в день</span>
//             </div>
//           </div>
//         </div>

//         <div className={styles.teamSection}>
//           <div
//             className={`${styles.teamMember} ${
//               fade ? styles.fadeIn : styles.fadeOut
//             }`}
//           >
//             <div className={styles.imageWrapper}>
//               <Image
//                 src={currentMember.image}
//                 alt={currentMember.name}
//                 width={300}
//                 height={400}
//                 className={styles.image}
//               />
//             </div>
//             <div className={styles.memberInfo}>
//               <h3 className={styles.memberName}>{currentMember.name}</h3>
//               <p className={styles.memberPosition}>{currentMember.position}</p>
//             </div>
//           </div>
//           <div className={styles.teamIndicator}>
//             {teamMembers.map((_, index) => (
//               <button
//                 key={index}
//                 className={`${styles.indicatorDot} ${
//                   index === currentMemberIndex ? styles.active : ""
//                 }`}
//                 onClick={() => {
//                   setFade(false);
//                   setTimeout(() => {
//                     setCurrentMemberIndex(index);
//                     setFade(true);
//                   }, 500);
//                 }}
//                 aria-label={`Показать участника команды ${index + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// import scss from "./ProjectsPage.module.scss";

// export default function ProjectsPage() {
//   return (
//     <div className={scss.ProjectsPage}>
//       <div className="container">
//         <div className={scss.content}>
//           <h1>Наши проекты</h1>
//         </div>
//       </div>
//     </div>
//   );
// }
