import React from 'react';

export enum ServiceType {
  CAB = 'Cab',
  PARCEL = 'Parcel',
  FUEL = 'Fuel',
  MECHANIC = 'Mechanic',
}

export enum View {
    LOGIN = 'LOGIN',
    DASHBOARD = 'DASHBOARD',
    BOOKING = 'BOOKING',
    TRACKING = 'TRACKING',
}

export interface Service {
  type: ServiceType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Rider {
  name: string;
  rating: number;
  vehicleModel: string;
  licensePlate: string;
  avatarUrl: string;
}

export interface Booking {
  id: string;
  service: Service;
  details: Record<string, any>;
  rider: Rider;
  status: string;
}

export interface AiDiagnosis {
    possibleCauses: string[];
    checklist: string[];
}