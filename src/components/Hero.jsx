import React from 'react';

export default function Hero({ infoCount, logicCount, playedCount }) {
  return (
    <section className="hero">
      <h1>IT, Dasturlash &amp; Mantiqiy Savollar</h1>
      <p>O'z bilimingizni sinang, ballar to'plang va umumiy reytingda peshqadam bo'ling!</p>

      <div className="stat-pills">
        <div className="stat-pill">
          <span>💻 IT &amp; Dasturlash:</span>
          <strong>{infoCount}</strong>
        </div>
        <div className="stat-pill">
          <span>🧠 Mantiqiy savollar:</span>
          <strong>{logicCount}</strong>
        </div>
        <div className="stat-pill">
          <span>🎯 Bajarilgan testlar:</span>
          <strong>{playedCount}</strong>
        </div>
      </div>
    </section>
  );
}
