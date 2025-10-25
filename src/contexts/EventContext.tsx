import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CalendarEvent } from "@/types/event";
import { toast } from "sonner";

const API_BASE_URL = "http://localhost:8080/api/events";

interface EventContextType {
  events: CalendarEvent[];
  loading: boolean;
  addEvent: (event: Omit<CalendarEvent, "id">) => Promise<void>;
  updateEvent: (id: string, event: Partial<CalendarEvent>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  refreshEvents: () => Promise<void>;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

interface EventProviderProps {
  children: ReactNode;
  userId: number;
}

export const EventProvider = ({ children, userId }: EventProviderProps) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);

  // Load events on mount
  useEffect(() => {
    loadEvents();
  }, [userId]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/user/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch events");
      }
      const data = await response.json();
      const mappedEvents = data.map((event: any) => ({
        id: event.id.toString(),
        userId: event.userId,
        title: event.title,
        date: event.date,
        time: event.time,
        description: event.description,
      }));
      setEvents(mappedEvents);
    } catch (error) {
      console.error("Error loading events:", error);
      toast.error("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const addEvent = async (event: Omit<CalendarEvent, "id">) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          title: event.title,
          date: event.date,
          time: event.time,
          description: event.description,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create event");
      }

      const data = await response.json();
      const newEvent: CalendarEvent = {
        id: data.id.toString(),
        userId: data.userId,
        title: data.title,
        date: data.date,
        time: data.time,
        description: data.description,
      };

      setEvents([...events, newEvent]);
      toast.success("Event added successfully!");
    } catch (error) {
      console.error("Error adding event:", error);
      toast.error("Failed to add event");
      throw error;
    }
  };

  const updateEvent = async (id: string, eventUpdate: Partial<CalendarEvent>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: eventUpdate.title,
          date: eventUpdate.date,
          time: eventUpdate.time,
          description: eventUpdate.description,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update event");
      }

      const data = await response.json();
      const updatedEvent: CalendarEvent = {
        id: data.id.toString(),
        userId: data.userId,
        title: data.title,
        date: data.date,
        time: data.time,
        description: data.description,
      };

      setEvents(events.map((e) => (e.id === id ? updatedEvent : e)));
      toast.success("Event updated successfully!");
    } catch (error) {
      console.error("Error updating event:", error);
      toast.error("Failed to update event");
      throw error;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete event");
      }

      setEvents(events.filter((e) => e.id !== id));
      toast.success("Event deleted successfully!");
    } catch (error) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete event");
      throw error;
    }
  };

  const refreshEvents = async () => {
    await loadEvents();
  };

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        addEvent,
        updateEvent,
        deleteEvent,
        refreshEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error("useEvents must be used within an EventProvider");
  }
  return context;
};
