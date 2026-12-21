# 05_WEBSITE — статический сайт GHI (staging, noindex)

Сейчас: главная H01, страница /people/ (P01) и заглушки «Page in design».

## Как открыть локально
VS Code → правый клик на `05_WEBSITE/index.html` → Open with Live Server (в `.vscode/settings.json` корень сервера уже `/05_WEBSITE`).

## Правило путей (обязательно для каждой новой страницы)
Все ссылки, стили, скрипты и картинки — ОТНОСИТЕЛЬНЫЕ, никогда не с «/» в начале. Так сайт работает и на Live Server, и в подкаталоге GitHub Pages (`https://helen369-gif1.github.io/GHI_Master/`).
Глубина страницы: `index.html` → `assets/…`, `people/…`; `/people/index.html` → `../assets/…`, `../mission/`; `/solution/homes/index.html` → `../../assets/…`, `../../people/`.
Ссылки на страницы заканчиваются на `/` (например `../people/`). Двойной щелчок по файлу не поддерживается — только Live Server или сервер.

## Проверка перед commit
`python 07_QA/check_paths.py` — проверяет все ссылки и файлы как в корне, так и в подкаталоге. Должно быть «всё в порядке».

## Публикация
Только папка `05_WEBSITE` через `.github/workflows/pages.yml` (GitHub → Settings → Pages → Source: GitHub Actions). Остальные папки репозитория не публикуются.
