import { useState, useEffect } from "react";
import { Plus, Calendar as CalendarIcon, Clock, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { CalendarEvent } from "@/types/event";
import { useEvents } from "@/contexts/EventContext";

const CalendarSection = () => {
  const { events, loading, addEvent, deleteEvent } = useEvents();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventTime, setNewEventTime] = useState("");
  const [newEventDescription, setNewEventDescription] = useState("");
  const [eventsForSelectedDay, setEventsForSelectedDay] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split("T")[0];
      setEventsForSelectedDay(events.filter((e) => e.date === dateStr));
    }
  }, [selectedDate, events]);

  const handleAddEvent = async () => {
    if (newEventTitle.trim() && selectedDate) {
      await addEvent({
        title: newEventTitle,
        date: selectedDate.toISOString().split("T")[0],
        time: newEventTime,
        description: newEventDescription,
      });
      
      setNewEventTitle("");
      setNewEventTime("");
      setNewEventDescription("");
      setIsDialogOpen(false);
    }
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return events.filter((e) => e.date === dateStr);
  };

  const goToPreviousMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold gradient-text flex items-center gap-2">
          <CalendarIcon className="h-8 w-8" />
          Calendar & Events
        </h2>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] hover:shadow-[0_0_25px_hsl(280,87%,55%/0.6)] smooth-transition hover:scale-105">
              <Plus className="h-4 w-4 mr-2" />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border border-white/10 shadow-[0_0_50px_hsl(var(--primary)/0.3)] scale-in backdrop-blur-3xl">
            <DialogHeader>
              <DialogTitle className="gradient-text text-xl">Create New Event</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="event-title">Event Title</Label>
                <Input
                  id="event-title"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="e.g., Team Meeting"
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)] smooth-transition"
                />
              </div>
              
              <div>
                <Label htmlFor="event-time">Time</Label>
                <Input
                  id="event-time"
                  type="time"
                  value={newEventTime}
                  onChange={(e) => setNewEventTime(e.target.value)}
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)] smooth-transition"
                />
              </div>
              
              <div>
                <Label htmlFor="event-description">Description (optional)</Label>
                <Textarea
                  id="event-description"
                  value={newEventDescription}
                  onChange={(e) => setNewEventDescription(e.target.value)}
                  placeholder="Add event details..."
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)] smooth-transition"
                />
              </div>
              
              <Button 
                onClick={handleAddEvent} 
                className="w-full bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] hover:shadow-[0_0_20px_hsl(280,87%,55%/0.5)] smooth-transition"
              >
                Add Event
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <div className="glass-card p-6 space-y-4 border border-white/10 shadow-[0_0_30px_hsl(var(--primary)/0.15)] smooth-transition hover:shadow-[0_0_40px_hsl(var(--primary)/0.25)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold gradient-text">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={goToPreviousMonth}
                className="h-8 w-8 p-0 glass-card hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] smooth-transition hover:scale-105"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={goToNextMonth}
                className="h-8 w-8 p-0 glass-card hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] smooth-transition hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            month={currentMonth}
            onMonthChange={setCurrentMonth}
            className="rounded-lg"
            modifiers={{
              hasEvents: (date) => getEventsForDate(date).length > 0,
              today: new Date(),
            }}
            modifiersClassNames={{
              hasEvents: "bg-gradient-to-br from-primary/30 to-secondary/30 shadow-[0_0_10px_hsl(var(--primary)/0.3)] font-semibold",
              today: "ring-2 ring-accent shadow-[0_0_15px_hsl(var(--accent)/0.4)]",
            }}
          />
        </div>

        {/* Events List */}
        <div className="glass-card p-6 space-y-4 border border-white/10 shadow-[0_0_30px_hsl(var(--secondary)/0.15)] smooth-transition hover:shadow-[0_0_40px_hsl(var(--secondary)/0.25)]">
          <h3 className="text-lg font-semibold gradient-text">
            Events for {selectedDate?.toLocaleDateString()}
          </h3>
          
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {eventsForSelectedDay.length > 0 ? (
              eventsForSelectedDay.map((event) => (
                <div 
                  key={event.id} 
                  className="glass-card p-4 space-y-2 smooth-transition hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)] hover:-translate-y-1 slide-up group border border-white/5"
                >
                  <div className="flex items-start justify-between">
                    <h4 className="font-semibold text-foreground/90">{event.title}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteEvent(event.id)}
                      className="opacity-0 group-hover:opacity-100 h-7 w-7 p-0 hover:bg-destructive/20 hover:text-destructive smooth-transition hover:scale-110"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  
                  {event.time && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                  )}
                  
                  {event.description && (
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 space-y-2 fade-in">
                <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No events for this day</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarSection;
