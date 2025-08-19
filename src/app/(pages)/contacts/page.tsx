import scss from "./ContactsPage.module.scss";

export default function ContactsPage() {
  return (
    <div className={scss.ContactsPage}>
      <div className="container">
        <div className={scss.content}>
          <h1>Контакты</h1>
        </div>
      </div>
    </div>
  );
}
