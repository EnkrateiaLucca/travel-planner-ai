
export interface Activity {
  time: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
}

export interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  tripTitle: string;
  itinerary: DayPlan[];
}
