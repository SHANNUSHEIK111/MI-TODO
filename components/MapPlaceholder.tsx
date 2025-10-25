import React from 'react';

const MapPlaceholder: React.FC = () => {
  return (
    <div 
        className="absolute inset-0 w-full h-full bg-gray-100 opacity-40" 
        style={{ 
            backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/012/990/476/large_2x/world-map-on-a-white-background-with-grid-lines-and-dots-vector.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
    >
    </div>
  );
};

export default MapPlaceholder;