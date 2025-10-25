import React from 'react';
import { UserCircleIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-transparent">
      <h1 className="text-2xl font-bold tracking-tighter text-gray-900" style={{textShadow: '0 1px 2px rgba(255,255,255,0.5)'}}>MITODO</h1>
      <button className="text-gray-800">
        <UserCircleIcon className="w-8 h-8" />
      </button>
    </header>
  );
};

export default Header;