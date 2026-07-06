import React from 'react';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: 8 }}>
        <span>Rove — a Hotel Search API front end</span>
        <a href="https://demohotelsapi.pythonanywhere.com/" target="_blank" rel="noreferrer">
          demohotelsapi.pythonanywhere.com
        </a>
      </div>
    </footer>
  );
}
