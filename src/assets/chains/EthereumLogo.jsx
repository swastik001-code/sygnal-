import React from 'react';

export default function EthereumLogo(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" {...props}>
      <path fill="#343434" d="M15.925 23.969l-9.819-5.799L15.925 32l9.83-13.831z"/>
      <path fill="#8C8C8C" d="M16.075 23.969l9.83-5.799L16.075 32z"/>
      <path fill="#3C3C3B" d="M15.925 21.905l-9.819-5.786 9.819-4.398z"/>
      <path fill="#8C8C8C" d="M16.075 21.905l9.83-5.786-9.83-4.398z"/>
      <path fill="#343434" d="M15.925 0L6.106 15.289l9.819 4.398z"/>
      <path fill="#8C8C8C" d="M16.075 0l9.83 15.289-9.83 4.398z"/>
    </svg>
  );
}
