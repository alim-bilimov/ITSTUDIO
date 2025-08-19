import scss from "./ProjectsPage.module.scss";

export default function ProjectsPage() {
  return (
    <div className={scss.ProjectsPage}>
      <div className="container">
        <div className={scss.content}>
          <h1>Наши проекты</h1>
        </div>
      </div>
    </div>
  );
}
