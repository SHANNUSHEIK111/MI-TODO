import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  const Icon = service.icon;
  return (
    <button
      onClick={onClick}
      className="bg-white/70 backdrop-blur-md p-4 rounded-xl text-left border border-gray-200 hover:border-orange-400 hover:bg-white transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="mb-3">
         <Icon className="w-8 h-8 text-orange-500" />
      </div>
      <h3 className="font-bold text-gray-900">{service.title}</h3>
      <p className="text-sm text-gray-500">{service.description}</p>
    </button>
  );
};

export default ServiceCard;