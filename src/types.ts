export interface Student {
  id: string;
  name: string;
  studentCode: string;
  class: string;
  faculty: string;
  avatarUrl: string;
}

export interface PointCategory {
  id: string;
  title: string;
  maxPoints: number;
  earnedPoints: number;
  description: string;
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  points: number;
  date: string;
  location: string;
  status: 'available' | 'registered' | 'completed';
  imageUrl?: string;
  organizer: string;
  description?: string;
}

export interface Proof {
  id: string;
  activityName: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  pointsRequested: number;
}
