
import React from 'react';
import type { Itinerary, Activity } from '../types';

interface TimelineProps {
  itinerary: Itinerary;
  selectedActivity: Activity | null;
  onActivitySelect: (activity: Activity) => void;
}

const MapPinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

const Timeline: React.FC<TimelineProps> = ({ itinerary, selectedActivity, onActivitySelect }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{itinerary.tripTitle}</h2>
      <div className="space-y-8">
        {itinerary.itinerary.map((dayPlan, dayIndex) => (
          <div key={dayPlan.day}>
            <div className="flex items-center mb-4">
              <div className="bg-blue-600 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg mr-4 shadow">
                {dayPlan.day}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700">Day {dayPlan.day}</h3>
                <p className="text-gray-500">{dayPlan.title}</p>
              </div>
            </div>
            <div className="border-l-2 border-blue-200 ml-5 pl-8 space-y-4">
              {dayPlan.activities.map((activity, activityIndex) => {
                const isSelected = selectedActivity?.description === activity.description && selectedActivity?.location === activity.location;
                return (
                  <div
                    key={activityIndex}
                    onClick={() => onActivitySelect(activity)}
                    className={`p-4 rounded-lg cursor-pointer transition-all duration-300 relative ${isSelected ? 'bg-blue-100 border border-blue-500 shadow-md' : 'bg-gray-50 hover:bg-white hover:shadow-sm border border-transparent'}`}
                  >
                    {isSelected && <div className="absolute -left-[39px] top-1/2 -mt-1.5 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>}
                    <p className="font-bold text-blue-800">{activity.time}</p>
                    <p className="font-semibold text-gray-800 mt-1">{activity.description}</p>
                    <div className="flex items-center mt-2 text-sm text-gray-600">
                      <MapPinIcon />
                      <span>{activity.location}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
