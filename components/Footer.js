import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <p>© {currentYear} - Дата создания сайта</p>
      <p>Автор: Иванов Иван Иванович</p>
    </footer>
  );
}

export default Footer;