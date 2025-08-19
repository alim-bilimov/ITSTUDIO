import scss from "./AboutPage.module.scss";

export default function AboutPage() {
  return (
    <div className={scss.AboutPage}>
      <div className="container">
        <div className={scss.content}>
          <h1>О компании</h1>;
        </div>
      </div>
    </div>
  );
}
