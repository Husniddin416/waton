import React from 'react';

export default function Footer({ onScrollToAuthor }) {
  return (
    <footer>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <p>© InfoLogik — Informatika va Mantiqiy Savollar Portali. Barcha huquqlar himoyalangan.</p>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Loyiha muallifi: <strong style={{ color: 'var(--primary)', cursor: 'pointer' }} onClick={onScrollToAuthor}>👨‍💻 Muhammaddiyor</strong>
        </p>
      </div>
    </footer>
  );
}
