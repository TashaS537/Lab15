import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Section from './Section';
import Article from './Article';
import Aside from './Aside';

function Main() {
  return (
    <div className="main-content">
      <Section />
      <Article />
      <Aside />
    </div>
  );
}

export default Main;