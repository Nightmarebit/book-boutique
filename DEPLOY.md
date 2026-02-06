# Деплой через Git (GitHub)

## 1. Создай репозиторий на GitHub

- Зайди на [github.com](https://github.com) → New repository
- Имя любое (например `book-boutique`)
- **Не** ставь галочки "Add README" / ".gitignore" — у нас уже есть файлы
- Create repository

## 2. Подключи папку к репозиторию и запушь

В терминале из папки проекта:

```bash
cd "/Users/nightmare/Book Store"

git init
git add .
git commit -m "Book Boutique landing"
git branch -M main
git remote add origin https://github.com/ТВОЙ_ЛОГИН/book-boutique.git
git push -u origin main
```

(Замени `ТВОЙ_ЛОГИН/book-boutique` на свой репо, если имя другое.)

## 3. Включи GitHub Pages

- В репозитории: **Settings** → слева **Pages**
- **Source**: Deploy from a branch
- **Branch**: `main` → папка `/ (root)` → Save
- Через 1–2 минуты сайт будет по адресу:

**https://ТВОЙ_ЛОГИН.github.io/book-boutique/**

---

## Альтернатива: Vercel (удобный URL)

1. Залей код на GitHub (шаги 1–2 выше).
2. Зайди на [vercel.com](https://vercel.com) → Add New → Project → Import Git repository.
3. Выбери репо, Deploy (настройки по умолчанию подойдут).
4. Получишь ссылку вида **https://book-boutique-xxx.vercel.app** (и можно привязать свой домен).

Статика (HTML/CSS/JS) на Vercel деплоится без доп. настроек.
