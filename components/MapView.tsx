import React, { useState, useEffect } from 'react';
import type { Activity } from '../types';

interface MapViewProps {
  selectedActivity: Activity | null;
}

const MapView: React.FC<MapViewProps> = ({ selectedActivity }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    if (selectedActivity) {
      setIsExpanded(true);
    }
  }, [selectedActivity]);

  const mapSrc = selectedActivity
    ? `https://maps.google.com/maps?q=${selectedActivity.latitude},${selectedActivity.longitude}&z=15&output=embed`
    : `https://maps.google.com/maps?q=world&z=1&output=embed`;

  return (
    <div className="h-full w-full relative bg-gray-200 overflow-hidden">
      <iframe
        title="Location Map"
        src={mapSrc}
        className="w-full h-full border-0"
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
      
      {selectedActivity && (
        <div className="absolute top-4 right-4 w-80 max-w-[calc(100%-2rem)] z-10 font-sans">
          <div className={`bg-white/95 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden border border-white/20 transition-all duration-300 ease-in-out ${isExpanded ? 'ring-1 ring-black/5' : ''}`}>
             
            {/* Header */}
            <div 
              className="p-4 flex items-start justify-between cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <div className="flex items-start gap-3 overflow-hidden">
                 <div className="mt-1 bg-blue-100 p-1.5 rounded-full text-blue-600 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                 </div>
                 <div className="min-w-0">
                    <h3 className="font-bold text-gray-800 leading-tight truncate">{selectedActivity.location}</h3>
                    {!isExpanded && (
                         <p className="text-xs text-gray-500 mt-1 truncate">{selectedActivity.description}</p>
                    )}
                 </div>
              </div>
              <button className="text-gray-400 hover:text-blue-600 transition-colors mt-0.5 ml-2 flex-shrink-0">
                 {isExpanded ? (
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                   </svg>
                 ) : (
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                   </svg>
                 )}
              </button>
            </div>

            {/* Expanded Content */}
            <div className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50/50 ${isExpanded ? 'max-h-96 opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'}`}>
               <div className="p-4 space-y-3">
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">Time</span>
                    <p className="text-sm font-medium text-gray-800 bg-white inline-block px-2 py-1 rounded border border-gray-200 shadow-sm">{selectedActivity.time}</p>
                  </div>
                  
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">Description</span>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedActivity.description}</p>
                  </div>

                  <div className="pt-2">
                     <a 
                       href={`https://www.google.com/maps/search/?api=1&query=${selectedActivity.latitude},${selectedActivity.longitude}`}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="flex items-center justify-center w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm hover:shadow group-hover:shadow-md"
                     >
                       <span>Open in Google Maps</span>
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                       </svg>
                     </a>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;