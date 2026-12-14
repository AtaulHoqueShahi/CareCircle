
import { apiRequest } from "./api";
import type {
  Event,
  EventsResponse,
  EventResponse,
  ApiResponse,
} from "./event-types";

// Get All Upcoming Events
export async function getUpcomingEvents(): Promise<Event[]> {
  const data = await apiRequest<EventsResponse>("/events");
  return data.events;
}

// Get Event By ID
export async function getEventById(id: string): Promise<Event> {
  const data = await apiRequest<EventResponse>(`/events/${id}`);
  return data.event;
}

// Create Event
export async function createEvent(
  eventData: Partial<Event>
): Promise<EventResponse> {
  return apiRequest<EventResponse>("/events", {
    method: "POST",
    body: JSON.stringify(eventData),
  });
}

// Update Event
export async function updateEvent(
  id: string,
  eventData: Partial<Event>
): Promise<ApiResponse> {
  return apiRequest<ApiResponse>(`/events/${id}`, {
    method: "PATCH",
    body: JSON.stringify(eventData),
  });
}

// Delete Event
export async function deleteEvent(id: string): Promise<ApiResponse> {
  return apiRequest<ApiResponse>(`/events/${id}`, {
    method: "DELETE",
  });
}

// Join Event
export async function joinEvent(id: string): Promise<ApiResponse> {
  return apiRequest<ApiResponse>(`/events/${id}/join`, {
    method: "POST",
  });
}

// Leave Event
export async function leaveEvent(id: string): Promise<ApiResponse> {
  return apiRequest<ApiResponse>(`/events/${id}/leave`, {
    method: "DELETE",
  });
}

// Get Joined Events
export async function getJoinedEvents(): Promise<Event[]> {
  const data = await apiRequest<EventsResponse>("/events/joined/me");
  return data.events;
}
