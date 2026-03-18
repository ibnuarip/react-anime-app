import { useState } from 'react';

export default function Box({ title, children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <div className="box-title">
        {title && <h2>{title}</h2>}
        <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? '–' : '+'}
        </button>
      </div>
      {isOpen && children}
    </div>
  );
}
