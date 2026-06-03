# Chord — Фронтенд интернет-магазина музыкальных инструментов

Репозиторий содержит интерфейс и структуру веб-ресурса **«Chord»** — современного интернет-магазина музыкальных инструментов и профессионального аудиооборудования. Проект спроектирован и подготовлен к разработке в рамках учебной практики.

## 🎵 О проекте
Цель проекта — анализ современных e-commerce платформ, проектирование информационной архитектуры и создание визуальной концепции удобного коммерческого сайта. 

Интерфейс включает в себя **6 основных страниц**:
1. **Главная страница:** Hero-секция с уникальным торговым предложением («Твой идеальный звук»), плитки популярных категорий и витрина товаров.
2. **О компании:** История бренда, миссия и структурированный блок преимуществ.
3. **Новости:** Лента публикаций с датами, анонсами поступлений товаров и мастер-классов.
4. **Наши шоурумы:** Страница для омниканальных продаж с интерактивной картой четырех филиалов.
5. **Отзывы:** Модуль с формой обратной связи и двухколоночная сетка отзывов клиентов.
6. **Контакты:** Реквизиты офиса, ссылки на социальные сети и форма отправки сообщений.

## 🎨 Дизайн-система и UI/UX
Визуальное зонирование построено на строгой блочной структуре с большими белыми отступами, что убирает визуальный шум и фокусирует внимание пользователя. 

### Цветовая палитра:
* **Тёмно-синий `#23314A`:** Основа структуры (шапка, подвал, заголовки). Ассоциируется с надежностью, экспертностью и передает глубину звука.
* **Кораллово-розовый `#DB8084`:** Эмоциональный акцент для конверсионных элементов (кнопки «Купить», «В каталог»), мгновенно привлекающий внимание.
* **Дымчатый серо-голубой `#8FA1B1`:** Связующий оттенок для второстепенных элементов (рамки карточек, иконки, формы), обеспечивающий чистоту интерфейса.

*Сетки «четыре в ряд» (категории) и «три в ряд» (товары) обладают высоким адаптивным потенциалом и легко трансформируются под экраны планшетов и мобильных телефонов.*

## 🛠️ Технологический стек
Для реализации спроектированных макетов в коде выбран следующий стек технологий:
* **HTML5:** Создание семантической разметки (`header`, `nav`, `main`, `section`, `footer`).
* **CSS3 (Flexbox & Grid Layout):** Построение адаптивных сеток карточек товаров и элементов форм.
* **JavaScript (ES6+):** Валидация форм на стороне клиента и интеграция API интерактивных карт (Яндекс Карты или Leaflet).

## 📈 Результаты UI/UX-аудита
В ходе проектирования был проведен критический аудит макетов и выявлен один дефект контента: на странице «Новости» для всех записей использовалось одно и то же изображение гитары. Ошибка зафиксирована и будет устранена на этапе вёрстки путем замены на тематические медиафайлы. Остальные страницы успешно прошли проверку.

----------------------------------------------------------------------------------------------------------------------------------------



# 🎸 Chord — Musical Instruments E-Commerce Interface Design

A professional e-commerce user interface design concept for "Chord", a modern online store specializing in musical instruments and audio equipment. This project was successfully developed and documented as part of an educational internship program.

---

## 📑 Project Overview

The main goal of this project was to design a clean, high-converting, and user-friendly interface for a commercial musical web platform. It includes a comprehensive competitor analysis, formal technical specifications, well-structured information architecture, and high-fidelity wireframes for six key web pages.

### Designed Pages:
1. **Home Page** — Features a bold Hero-section with a Unique Value Proposition ("Your Perfect Sound"), popular categories grid, and a featured products showcase.
2. **About Us** — Company history, core mission, and a structured benefits block.
3. **News Feed** — A clean layout for company updates, masterclasses, and new arrivals.
4. **Our Showrooms** — Designed for omnichannel sales, incorporating interactive map grids and multi-branch contact cards.
5. **Reviews** — A dedicated user-generated content module featuring a feedback form and a two-column review grid.
6. **Contacts** — Final touchpoint with corporate details, social media links, and a direct messaging form.

---

## 🎨 Design & UX/UI Decisions

* **Information Architecture:** Modeled via `draw.io` to ensure seamless user navigation paths (solid lines for navigation, dashed lines for global persistent components like Header and Footer).
* **Layout Structure:** Strict block system with generous white space padding to avoid cognitive overload and keep users focused. Product grids natively scale from 4-in-a-row (desktop) to elegant single-column vertical feeds (mobile).
* **Visual Anchors:** Sections are explicitly grouped with contrasting dark-blue blocks acting as visual anchors during scrolling.

### 🔴 Color Palette Strategy
* **Primary Deep Blue (`#23314A`):** Used for structural elements (Header/Footer/Banners) to project stability, trust, and acoustic premium quality.
* **Accent Coral Pink (`#DB8084`):** Represents passion for music; mathematically positioned on high-contrast areas to drive actions on conversion elements like "Buy" and "To Catalog" buttons.
* **Smoky Gray-Blue (`#8FA1B1`):** Ensures UI balance, utilized for input forms, product card borders, and subheadings to reduce visual noise.

---

## 🛠️ Planned Tech Stack for Development

To transform these Figma blueprints into a live application, the following stack is prepared:
* **HTML5:** For semantic markup layout (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
* **CSS3:** Leveraging **Flexbox** and **Grid Layout** to construct adaptive, pixel-perfect modular product grids and form layouts.
* **JavaScript (ES6+):** For client-side form validation (on Reviews & Contacts pages) and third-party Interactive Map API integrations (Yandex Maps / Leaflet).

---

## 🔍 UI/UX Audit & Improvements

During the final prototyping stage, a critical audit was conducted:
* **Identified Bug:** The "News" page incorrectly reused a duplicate electric guitar placeholder image for unrelated microphone and keyboard articles.
* **Resolution:** All media asset paths are scheduled to be swapped with context-relevant imagery during the upcoming frontend development phase.





*Проект выполнен в учебных целях для закрепления навыков проектирования коммерческих интерфейсов и UI/UX-дизайна.*
# Chord
