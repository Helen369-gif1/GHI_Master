#!/usr/bin/env python3
"""Проверка путей сайта. Запуск из корня репозитория:  python 07_QA/check_paths.py
Моделирует публикацию в подкаталоге (https://имя.github.io/ИМЯ_РЕПОЗИТОРИЯ/) и в корне.
Проверяет все href/src/srcset: файл существует и ссылка не выходит за пределы сайта."""
import os, re, sys
from urllib.parse import urljoin, urlparse, unquote
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '05_WEBSITE')
SITE = os.path.abspath(SITE)
ATTR = re.compile(r'\b(href|src|srcset|poster)="([^"]*)"')
bad = []; n = 0; pages = 0
for mount in ('/', '/GHI_Master/'):
    for root, _, files in os.walk(SITE):
        for f in files:
            if not f.endswith('.html'): continue
            p = os.path.join(root, f); pages += 1
            rel = os.path.relpath(p, SITE).replace(os.sep, '/')
            base = 'https://h' + mount + rel[:-len('index.html')] if f == 'index.html' else 'https://h' + mount + rel
            for attr, val in ATTR.findall(open(p, encoding='utf-8').read()):
                items = [x.strip().split(' ')[0] for x in val.split(',')] if attr == 'srcset' else [val]
                for it in items:
                    if not it or it.startswith(('#', 'data:', 'mailto:', 'tel:', 'http://', 'https://')): continue
                    if rel == '404.html' and it == '/': continue  # 404 лежит на любой глубине; для github.io ссылку на подкаталог ставит скрипт в самой странице
                    n += 1
                    u = urlparse(urljoin(base, it)); path = unquote(u.path)
                    if not path.startswith(mount):
                        bad.append((mount, rel, attr, it, 'выходит за пределы сайта')); continue
                    fp = os.path.join(SITE, path[len(mount):].replace('/', os.sep))
                    if path.endswith('/'): fp = os.path.join(fp, 'index.html')
                    if not os.path.isfile(fp): bad.append((mount, rel, attr, it, 'файл не найден'))
for css in ('assets/css',):
    for f in os.listdir(os.path.join(SITE, css)):
        t = open(os.path.join(SITE, css, f), encoding='utf-8').read()
        for m in re.findall(r'url\(\s*["\']?(?!data:)([^)"\']+)', t):
            n += 1
            if not os.path.isfile(os.path.normpath(os.path.join(SITE, css, m))): bad.append(('css', f, 'url', m, 'файл не найден'))
print(f'Страниц: {pages // 2}, проверено ссылок и файлов: {n} (в корне и в подкаталоге)')
for b in sorted(set(bad)): print('ОШИБКА', *b)
print('ИТОГ:', 'всё в порядке' if not bad else f'ошибок: {len(set(bad))}')
sys.exit(1 if bad else 0)
