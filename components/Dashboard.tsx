import React from 'react';
import { Service } from '../types';
import ServiceCard from './ServiceCard';

interface DashboardProps {
  services: Service[];
  onServiceSelect: (service: Service) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ services, onServiceSelect }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 pt-8 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent">
        <div className="mb-6 px-2">
            <h2 className="text-3xl font-bold text-gray-900">Hello!</h2>
            <p className="text-gray-500">What service do you need today?</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
            {services.map((service) => (
            <ServiceCard key={service.type} service={service} onClick={() => onServiceSelect(service)} />
            ))}
        </div>
    </div>
  );
};

export default Dashboard;