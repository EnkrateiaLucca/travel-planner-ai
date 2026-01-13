
import React, { useState, useCallback, useEffect } from 'react';
import ItineraryInput from './components/ItineraryInput';
import Timeline from './components/Timeline';
import MapView from './components/MapView';
import { generateItinerary } from './services/geminiService';
import type { Itinerary, Activity } from './types';

const WelcomePlaceholder: React.FC = () => (
    <div className="h-full w-full bg-gray-200 flex items-center justify-center p-8">
        <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10h6" />
            </svg>
            <h2 className="mt-4 text-2xl font-bold text-gray-600">Your Adventure Awaits</h2>
            <p className="mt-2 text-gray-500">Enter your travel details on the left to generate a personalized itinerary and see it visualized here.</p>
        </div>
    </div>
);


const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const handleGenerateItinerary = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setSelectedActivity(null);
    try {
      const generatedPlan = await generateItinerary(query);
      setItinerary(generatedPlan);
      // Automatically select the first activity of the first day
      if (generatedPlan.itinerary?.[0]?.activities?.[0]) {
        setSelectedActivity(generatedPlan.itinerary[0].activities[0]);
      }
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleActivitySelect = useCallback((activity: Activity) => {
    setSelectedActivity(activity);
  }, []);

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans bg-gray-100">
      <aside className="w-full md:w-2/5 lg:w-1/3 xl:w-1/4 h-full overflow-y-auto bg-white shadow-lg p-6 flex flex-col">
        <ItineraryInput onSubmit={handleGenerateItinerary} isLoading={isLoading} />
        
        {error && (
            <div className="my-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        )}
        
        <div className="flex-grow overflow-y-auto -mr-6 pr-6">
          {itinerary && (
            <Timeline 
              itinerary={itinerary} 
              selectedActivity={selectedActivity} 
              onActivitySelect={handleActivitySelect}
            />
          )}
        </div>
      </aside>

      <main className="flex-1 h-full">
        {itinerary ? (
           <MapView selectedActivity={selectedActivity} />
        ) : (
           <WelcomePlaceholder />
        )}
      </main>
    </div>
  );
};

export default App;
