import React from 'react';
import { Booking } from '../types';
import { PhoneIcon, MessageIcon, SOSIcon, ChevronLeftIcon } from './icons';

interface TrackingViewProps {
  booking: Booking;
  onEndService: () => void;
}

const TrackingView: React.FC<TrackingViewProps> = ({ booking, onEndService }) => {
  const { rider } = booking;

  return (
    <div className="absolute inset-0 z-10 bg-gray-50/95 backdrop-blur-md p-4 flex flex-col animate-slide-in-right">
      <div className="flex items-center mb-6">
        <button onClick={onEndService} className="p-2 -ml-2 rounded-full hover:bg-gray-200 transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-gray-800" />
        </button>
        <div className="flex-1 text-center">
            <p className="text-lg text-orange-600 font-semibold">Rider is on the way!</p>
        </div>
        <div className="w-6"></div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
            <p className="text-gray-500">Estimated Arrival Time</p>
            <p className="text-5xl font-bold text-gray-900">8 mins</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 flex items-center mb-4 border border-gray-200 shadow-sm">
            <img src={rider.avatarUrl} alt={rider.name} className="w-16 h-16 rounded-full mr-4 border-2 border-orange-400" />
            <div className="flex-1">
            <h4 className="font-bold text-lg text-gray-900">{rider.name}</h4>
            <p className="text-sm text-gray-500">{rider.vehicleModel} &bull; {rider.licensePlate}</p>
            <div className="flex items-center mt-1">
                <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                <span className="text-gray-800 font-bold">{rider.rating}</span>
            </div>
            </div>
            <div className="flex flex-col space-y-2">
                <button className="bg-green-500 p-2 rounded-full hover:bg-green-600 transition-colors"><PhoneIcon className="w-5 h-5 text-white" /></button>
                <button className="bg-orange-500 p-2 rounded-full hover:bg-orange-600 transition-colors"><MessageIcon className="w-5 h-5 text-white" /></button>
            </div>
        </div>
        
        {booking.details.aiDiagnosis && (
            <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg text-sm text-gray-700 mb-4">
                <h4 className="font-bold mb-1 text-gray-800">Notes for Mechanic:</h4>
                <p>
                    AI suggests: {booking.details.aiDiagnosis.possibleCauses.join(', ')}. Please check: {booking.details.aiDiagnosis.checklist.join(', ')}.
                </p>
            </div>
        )}
      </div>

      <div className="flex items-center space-x-3">
        <button onClick={onEndService} className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition-colors">
            Cancel Ride
        </button>
        <button className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors">
            <SOSIcon className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default TrackingView;