import React from 'react';

export default function SolanaLogo(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" {...props}>
      <defs>
        <linearGradient id="solana-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFA3" />
          <stop offset="100%" stopColor="#DC1FFF" />
        </linearGradient>
      </defs>
      <path fill="url(#solana-gradient)" d="M5.38 10.74h17.96l3.28-4.52H8.66z"/>
      <path fill="url(#solana-gradient)" d="M26.62 16.59H8.66l-3.28 4.52h17.96z"/>
      <path fill="url(#solana-gradient)" d="M5.38 26.96h17.96l3.28-4.52H8.66z"/>
    </svg>
  );
}
