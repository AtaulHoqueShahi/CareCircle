
export interface JoinedUser {
  userId: string;
  name: string;
  email: string;
  joinedAt: string;
}

export interface Event {
  _id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  location: string;
  date: string;
  creatorEmail: string;
  creatorName: string;
  creatorId: string;
  joinedUsers: JoinedUser[];
  createdAt: string;
  updatedAt: string;
}

export interface EventsResponse {
  success: boolean;
  count: number;
  events: Event[];
}

export interface EventResponse {
  success: boolean;
  event: Event;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}
