// Разрешаем импорты SCSS модулей
declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export default classes;
}
