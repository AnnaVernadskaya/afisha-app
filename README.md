# Afisha — афиша мероприятий

Учебный проект по курсу «Веб-ориентированные базы данных».
Выполнила: Вернадская А.А., группа МИСТ-25-3-1.

**Демо:** [annavernadskaya.github.io/afisha-app](https://annavernadskaya.github.io/afisha-app/)

Приложение на React для просмотра ближайших мероприятий: список карточек, избранное, фильтры по категориям, добавление мероприятия через форму, страница мероприятия и список организаторов, загружаемый с внешнего API.

## Технологии
- React + Vite
- React Router — страницы `/`, `/events/:id`, `/favorites`
- Context API — общий список мероприятий и избранное (`FavoritesContext`)
- Material UI — дизайн-система: своя тема, AppBar, Card, Snackbar, Dialog, Skeleton
- JSONPlaceholder — внешний API для списка организаторов

## Как запустить
```bash
npm install
npm run dev
```
Приложение откроется по адресу http://localhost:5173/afisha-app/
(путь `/afisha-app/` задан в `vite.config.js` для публикации на GitHub Pages)

## Этапы
Каждый этап задания — отдельный коммит в истории репозитория:
1. Компоненты, props, списки
2. State, события, избранное и фильтры
3. Форма с валидацией, загрузка данных с API
4. Роутинг и Context API
5. Оптимизация (memo, useCallback, useMemo) и доступность
6. Material UI, Toast, Modal, Skeleton
