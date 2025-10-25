export interface CalendarEvent {
  id: string;
  userId?: number;
  title: string;
  date: string;
  time?: string;
  description?: string;
}
