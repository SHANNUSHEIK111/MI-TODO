
import { Service, ServiceType, Rider } from './types';
import { CarIcon, BoxIcon, FuelIcon, WrenchIcon } from './components/icons';

export const SERVICES: Service[] = [
  {
    type: ServiceType.CAB,
    title: 'Book a Cab',
    description: 'Instant rides at your doorstep',
    icon: CarIcon,
  },
  {
    type: ServiceType.PARCEL,
    title: 'Send Parcel',
    description: 'Reliable & fast delivery',
    icon: BoxIcon,
  },
  {
    type: ServiceType.FUEL,
    title: 'Get Fuel',
    description: 'Delivered to your location',
    icon: FuelIcon,
  },
  {
    type: ServiceType.MECHANIC,
    title: 'Mechanic',
    description: 'On-demand vehicle assistance',
    icon: WrenchIcon,
  },
];

export const MOCK_RIDER: Rider = {
  name: 'Alex Ray',
  rating: 4.9,
  vehicleModel: 'Honda Activa 6G',
  licensePlate: 'KA 01 AB 1234',
  avatarUrl: 'https://picsum.photos/100/100',
};
