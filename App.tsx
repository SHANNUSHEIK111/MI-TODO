import React, { useState, useCallback } from 'react';
import { Service, Booking, View } from './types';
import { SERVICES, MOCK_RIDER } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BookingDrawer from './components/BookingDrawer';
import TrackingView from './components/TrackingView';
import MapPlaceholder from './components/MapPlaceholder';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  const handleLogin = useCallback(() => {
    setCurrentView(View.DASHBOARD);
  }, []);

  const handleServiceSelect = useCallback((service: Service) => {
    setSelectedService(service);
    setCurrentView(View.BOOKING);
  }, []);

  const handleBookingConfirm = useCallback((details: Record<string, any>) => {
    if (selectedService) {
      const newBooking: Booking = {
        id: `B${Date.now()}`,
        service: selectedService,
        details: details,
        rider: MOCK_RIDER,
        status: 'En route',
      };
      setActiveBooking(newBooking);
      setCurrentView(View.TRACKING);
      setSelectedService(null);
    }
  }, [selectedService]);

  const handleCancelBooking = useCallback(() => {
    setSelectedService(null);
    setCurrentView(View.DASHBOARD);
  }, []);

  const handleEndService = useCallback(() => {
    setActiveBooking(null);
    setCurrentView(View.DASHBOARD);
  }, []);

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-gray-50 text-gray-900 font-sans flex flex-col overflow-hidden relative">
      {currentView !== View.LOGIN && <Header />}
      <main className="flex-1 relative">
        <MapPlaceholder />
        
        {currentView === View.LOGIN && <LoginPage onLogin={handleLogin} />}
        
        {currentView === View.DASHBOARD && <Dashboard services={SERVICES} onServiceSelect={handleServiceSelect} />}
        
        {currentView === View.BOOKING && selectedService && (
          <BookingDrawer
            service={selectedService}
            onConfirm={handleBookingConfirm}
            onCancel={handleCancelBooking}
          />
        )}
        
        {currentView === View.TRACKING && activeBooking && (
          <TrackingView booking={activeBooking} onEndService={handleEndService} />
        )}
      </main>
    </div>
  );
};

export default App;