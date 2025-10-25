import React, { useState, useCallback } from 'react';
import { Service, ServiceType, AiDiagnosis } from '../types';
import { analyzeMechanicRequest } from '../services/geminiService';
import { MicrophoneIcon, ChevronLeftIcon } from './icons';

interface BookingDrawerProps {
  service: Service;
  onConfirm: (details: Record<string, any>) => void;
  onCancel: () => void;
}

const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
}

const BookingDrawer: React.FC<BookingDrawerProps> = ({ service, onConfirm, onCancel }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [parcelDetails, setParcelDetails] = useState('');
  const [fuelType, setFuelType] = useState('Petrol');
  const [fuelQuantity, setFuelQuantity] = useState('');
  const [mechanicProblem, setMechanicProblem] = useState('');
  const [aiDiagnosis, setAiDiagnosis] = useState<AiDiagnosis | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [error, setError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [listeningField, setListeningField] = useState<string | null>(null);
  
  const handleVoiceInput = useCallback((field: string) => {
    if (!recognition) {
        alert("Sorry, your browser doesn't support voice recognition.");
        return;
    }
    if (isListening) {
        recognition.stop();
        setIsListening(false);
        setListeningField(null);
        return;
    }
    
    setListeningField(field);
    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        switch(field) {
            case 'pickup': setPickupLocation(transcript); break;
            case 'destination': setDestination(transcript); break;
            case 'mechanicProblem': setMechanicProblem(transcript); break;
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setListeningField(null);
    };

    recognition.onend = () => {
        setIsListening(false);
        setListeningField(null);
    };
  }, [isListening]);

  const handleConfirm = () => {
    let details = {};
    switch (service.type) {
        case ServiceType.CAB:
            details = { pickupLocation, destination };
            break;
        case ServiceType.PARCEL:
            details = { pickupLocation, destination, parcelDetails };
            break;
        case ServiceType.FUEL:
            details = { location: pickupLocation, fuelType, fuelQuantity };
            break;
        case ServiceType.MECHANIC:
            details = { location: pickupLocation, mechanicProblem, aiDiagnosis };
            break;
    }
    onConfirm(details);
  };

  const handleGetAiDiagnosis = async () => {
    if (!mechanicProblem.trim()) {
      setError('Please describe the problem with your vehicle.');
      return;
    }
    setError('');
    setIsLoadingAi(true);
    setAiDiagnosis(null);
    try {
      const diagnosis = await analyzeMechanicRequest(mechanicProblem);
      setAiDiagnosis(diagnosis);
    } catch (e) {
      setError('Failed to get AI diagnosis. Please try again.');
      console.error(e);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const renderInputFieldWithMic = (placeholder: string, value: string, onChange: (val: string) => void, fieldName: string) => (
    <div className="relative w-full mb-3">
        <input 
            type="text" 
            placeholder={placeholder} 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-white p-3 rounded-lg border border-gray-300 pr-12 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800" 
        />
        <button 
            onClick={() => handleVoiceInput(fieldName)}
            aria-label={`Activate voice input for ${placeholder}`}
            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all ${
                isListening && listeningField === fieldName ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 hover:bg-orange-500 text-gray-500 hover:text-white'
            }`}
        >
            <MicrophoneIcon className="w-5 h-5" />
        </button>
    </div>
  );

  const renderForm = () => {
    switch (service.type) {
      case ServiceType.CAB:
      case ServiceType.PARCEL:
        return (
          <>
            {renderInputFieldWithMic(service.type === ServiceType.CAB ? "Enter pickup location" : "Pickup address", pickupLocation, setPickupLocation, 'pickup')}
            {renderInputFieldWithMic(service.type === ServiceType.CAB ? "Enter destination" : "Delivery address", destination, setDestination, 'destination')}
            {service.type === ServiceType.PARCEL && <input type="text" placeholder="Package details (e.g., 2kg, small box)" value={parcelDetails} onChange={e => setParcelDetails(e.target.value)} className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800" />}
          </>
        );
      case ServiceType.FUEL:
        return (
          <>
            {renderInputFieldWithMic("Your current location", pickupLocation, setPickupLocation, 'pickup')}
            <select value={fuelType} onChange={e => setFuelType(e.target.value)} className="w-full bg-white border border-gray-300 p-3 rounded-lg mb-3 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800">
              <option>Petrol</option>
              <option>Diesel</option>
            </select>
            <input type="number" placeholder="Quantity (in Liters)" value={fuelQuantity} onChange={e => setFuelQuantity(e.target.value)} className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800" />
          </>
        );
      case ServiceType.MECHANIC:
        return (
          <>
            {renderInputFieldWithMic("Your vehicle's location", pickupLocation, setPickupLocation, 'pickup')}
            <div className="relative w-full">
              <textarea
                value={mechanicProblem}
                onChange={(e) => setMechanicProblem(e.target.value)}
                placeholder="Describe the issue (e.g., 'My car is making a rattling noise...')"
                className="w-full bg-white p-3 rounded-lg mb-3 h-24 resize-none pr-12 border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800"
              />
              <button 
                  onClick={() => handleVoiceInput('mechanicProblem')}
                  aria-label="Activate voice input for problem description"
                  className={`absolute right-2 top-4 p-2 rounded-full transition-all ${
                      isListening && listeningField === 'mechanicProblem' ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 hover:bg-orange-500 text-gray-500 hover:text-white'
                  }`}
              >
                  <MicrophoneIcon className="w-5 h-5" />
              </button>
            </div>
            <button onClick={handleGetAiDiagnosis} disabled={isLoadingAi} className="w-full text-center bg-orange-500 text-white py-2 px-4 rounded-lg mb-3 hover:bg-orange-600 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed">
              {isLoadingAi ? 'Analyzing...' : 'Get AI Diagnosis'}
            </button>
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            {aiDiagnosis && (
              <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg text-sm text-gray-700">
                <h4 className="font-bold mb-1 text-gray-800">AI Preliminary Diagnosis:</h4>
                <p className="mb-2"><span className="font-semibold">Possible Causes:</span> {aiDiagnosis.possibleCauses.join(', ')}</p>
                <p><span className="font-semibold">Mechanic Checklist:</span> {aiDiagnosis.checklist.join(', ')}</p>
              </div>
            )}
          </>
        );
      default:
        return <p>Service form not available.</p>;
    }
  };

  return (
    <div className="absolute inset-0 z-10 bg-gray-50/95 backdrop-blur-md p-4 flex flex-col animate-slide-in-right">
       <div className="flex items-center mb-6">
        <button onClick={onCancel} className="p-2 -ml-2 rounded-full hover:bg-gray-200 transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-gray-800" />
        </button>
        <div className="flex-1 text-center">
          <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
        </div>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {renderForm()}
      </div>

      <div className="mt-4">
        <button onClick={handleConfirm} className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors">
          Confirm & Request
        </button>
      </div>
    </div>
  );
};

export default BookingDrawer;