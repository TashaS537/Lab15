import React from 'react';
import { Routes, Route } from 'react-router-dom';

function News() {
  return (
    <div>
      <h1>Последние новости</h1>
      <p>
        Сегодня состоялось открытие нового компьютерного класса в Южном федеральном университете. 
        Студенты теперь имеют доступ к современному оборудованию и программному обеспечению. 
        Это позволит улучшить качество образования и подготовить специалистов высокого уровня.
      </p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>Южный федеральный университет</h1>
      <p>
        Южный федеральный университет (ЮФУ) — один из крупнейших университетов юга России, 
        расположенный в Ростове-на-Дону и Таганроге. Университет был основан в 1915 году 
        и является ведущим научно-образовательным центром региона.
      </p>
    </div>
  );
}

function Contacts() {
  return (
    <div>
      <h1>Контакты</h1>
      <p>Телефон: +7 (999) 123-45-67</p>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 - Страница не найдена</h1>
      <p>Запрашиваемая страница не существует.</p>
    </div>
  );
}

function Article() {
  return (
    <div className="article">
      <Routes>
        <Route path="/news" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/" element={<News />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default Article;