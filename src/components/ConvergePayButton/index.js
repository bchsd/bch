
import React, { useEffect, useRef } from 'react';

export default function ConvergePayButton() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement('script');

    script.src =
      'https://www.convergepay.com/hosted-payments/buy_button_script/736d6e79567471735336433874444e4e677a6d7875674141415a38716768594a';

    script.async = true;

    script.onload = () => {
      console.log('ConvergePay script loaded.');
    };

    script.onerror = () => {
      console.error('Unable to load ConvergePay script.');
    };

    container.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ textAlign: 'center' }}>
      <button
        type="button"
        style={{
          color: '#ffffff',
          fontSize: '18px',
          fontWeight: '700',
          backgroundColor: '#0087a2',
          padding: '10px 24px',
          display: 'inline-block',
          borderRadius: '3px',
          border: '1px solid #0087a2',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#006b80';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#0087a2';
        }}
      >
        DONATE NOW
      </button>
    </div>
  );
}
