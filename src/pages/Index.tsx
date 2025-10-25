import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import KanbanColumn from "@/components/KanbanColumn";
import BottomNavigation from "@/components/BottomNavigation";
import GoalsSection from "@/components/GoalsSection";
import ProductivityTracker from "@/components/ProductivityTracker";
import { Task, ColumnId } from "@/types/task";
import { Goal, StreakData } from "@/types/goal";
import { CalendarEvent } from "@/types/event";
import CalendarSection from "@/components/CalendarSection";
import LoadingScreen from "@/components/LoadingScreen";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Index = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState("board");
  const [activeColumn, setActiveColumn] = useState<string>("today");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    lastActiveDate: new Date().toISOString(),
    completedDates: [],
  });
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth/login");
    }
  }, [user, authLoading, navigate]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("kanban-tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Initialize with sample tasks
      const sampleTasks: Task[] = [
        { id: "1", title: "Review project requirements", completed: false, columnId: "inbox" },
        { id: "2", title: "Design system architecture", completed: false, columnId: "tasks" },
        { id: "3", title: "Implement authentication", completed: false, columnId: "tasks" },
        { id: "4", title: "Write documentation", completed: false, columnId: "tasks" },
        { id: "5", title: "Deploy to production", completed: false, columnId: "tasks" },
      ];
      setTasks(sampleTasks);
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  // Load goals from localStorage on mount
  useEffect(() => {
    const savedGoals = localStorage.getItem("kanban-goals");
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
    
    const savedStreak = localStorage.getItem("kanban-streak");
    if (savedStreak) {
      setStreakData(JSON.parse(savedStreak));
    }
  }, []);

  // Save goals to localStorage
  useEffect(() => {
    localStorage.setItem("kanban-goals", JSON.stringify(goals));
  }, [goals]);

  // Save streak data to localStorage
  useEffect(() => {
    localStorage.setItem("kanban-streak", JSON.stringify(streakData));
  }, [streakData]);

  // Load calendar events from localStorage
  useEffect(() => {
    const savedEvents = localStorage.getItem("kanban-events");
    if (savedEvents) {
      setCalendarEvents(JSON.parse(savedEvents));
    }
  }, []);

  // Save calendar events to localStorage
  useEffect(() => {
    localStorage.setItem("kanban-events", JSON.stringify(calendarEvents));
  }, [calendarEvents]);

  // Update streak when user visits and completes a task
  const updateStreakOnVisit = (currentStreak: StreakData) => {
    const today = new Date().toISOString().split("T")[0];
    const lastActive = new Date(currentStreak.lastActiveDate).toISOString().split("T")[0];

    if (today === lastActive) {
      return; // Already visited today
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    // Check if user has completed at least one task
    const hasCompletedTaskToday = tasks.some((t) => t.completed);

    if (hasCompletedTaskToday) {
      if (lastActive === yesterdayStr) {
        // Continue streak
        setStreakData({
          currentStreak: currentStreak.currentStreak + 1,
          lastActiveDate: new Date().toISOString(),
          completedDates: [...currentStreak.completedDates, today],
        });
      } else {
        // Reset streak
        setStreakData({
          currentStreak: 1,
          lastActiveDate: new Date().toISOString(),
          completedDates: [today],
        });
      }
    } else {
      // Just update last active, don't increment streak
      setStreakData({
        ...currentStreak,
        lastActiveDate: new Date().toISOString(),
      });
    }
  };

  // Keyboard shortcut for quick add (Ctrl+N)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "n") {
        e.preventDefault();
        handleAddTask("inbox", "New Task");
        toast.success("Quick task added to Inbox!");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const columns = [
    { id: "today" as ColumnId, title: "Today" },
    { id: "week" as ColumnId, title: "This Week" },
    { id: "later" as ColumnId, title: "Later" },
  ];

  const handleAddTask = (columnId: string, title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      columnId,
    };
    setTasks([...tasks, newTask]);
    toast.success("Task added successfully!");
  };

  const handleToggleTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    
    // Toggle task completion
    setTasks(tasks.map((t) => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
    
    const today = new Date().toISOString().split("T")[0];
    const lastActive = new Date(streakData.lastActiveDate).toISOString().split("T")[0];

    // Update streak when completing a task
    if (!task.completed && today !== lastActive) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];

      if (lastActive === yesterdayStr) {
        setStreakData({
          currentStreak: streakData.currentStreak + 1,
          lastActiveDate: new Date().toISOString(),
          completedDates: [...streakData.completedDates, today],
        });
      } else {
        setStreakData({
          currentStreak: 1,
          lastActiveDate: new Date().toISOString(),
          completedDates: [today],
        });
      }
    }
    
    toast.success(task.completed ? "Task marked as incomplete" : "Task completed!");
  };

  const handleAddGoal = (goal: Omit<Goal, "id">, customTasks: string[]) => {
    // Create task IDs for custom tasks
    const newTaskIds: string[] = [];
    const newTasks: Task[] = customTasks.map((taskTitle) => {
      const taskId = `${Date.now()}-${Math.random()}`;
      newTaskIds.push(taskId);
      return {
        id: taskId,
        title: taskTitle,
        completed: false,
        columnId: "tasks",
      };
    });
    
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
      subtaskIds: newTaskIds,
    };
    
    setTasks([...tasks, ...newTasks]);
    setGoals([...goals, newGoal]);
  };

  const handleUpdateGoal = (goalId: string, updates: Partial<Goal>) => {
    setGoals(goals.map((g) => (g.id === goalId ? { ...g, ...updates } : g)));
  };

  const handleDeleteGoal = (goalId: string) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;
    
    // Remove the goal and its associated tasks
    const updatedGoals = goals.filter((g) => g.id !== goalId);
    const updatedTasks = tasks.filter((t) => !goal.subtaskIds.includes(t.id));
    
    setGoals(updatedGoals);
    setTasks(updatedTasks);
  };

  const handleAddEvent = (event: Omit<CalendarEvent, "id">) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: Date.now().toString(),
    };
    setCalendarEvents([...calendarEvents, newEvent]);
  };

  const handleDeleteEvent = (id: string) => {
    setCalendarEvents(calendarEvents.filter((e) => e.id !== id));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    toast.success("Task deleted");
  };

  const handleEditTask = (taskId: string, newTitle: string) => {
    setTasks(
      tasks.map((task) => (task.id === taskId ? { ...task, title: newTitle } : task))
    );
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTaskId(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (columnId: string) => {
    if (draggedTaskId) {
      setTasks(
        tasks.map((task) =>
          task.id === draggedTaskId ? { ...task, columnId } : task
        )
      );
      toast.success("Task moved!");
    }
  };

  const scrollToColumn = (columnId: string) => {
    setActiveColumn(columnId);
    const element = document.getElementById(`column-${columnId}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const renderView = () => {
    switch (activeView) {
      case "inbox":
        return (
          <div className="max-w-6xl mx-auto">
            <CalendarSection
              events={calendarEvents}
              onAddEvent={handleAddEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          </div>
        );

      case "planner":
        return (
          <div className="max-w-6xl mx-auto space-y-12">
            <div>
             <GoalsSection
          tasks={tasks}
          onToggleSubtask={handleToggleTask}
        />
            </div>

            <div>
              <ProductivityTracker tasks={tasks} goals={goals} streakData={streakData} />
            </div>
          </div>
        );

      case "board":
      default:
        return (
          <div className="flex gap-4 pb-24 min-h-full">
            {columns.map((column) => (
              <div key={column.id} id={`column-${column.id}`}>
                <KanbanColumn
                  id={column.id}
                  title={column.title}
                  tasks={tasks.filter((task) => task.columnId === column.id)}
                  onAddTask={handleAddTask}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                  onEditTask={handleEditTask}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                />
              </div>
            ))}
          </div>
        );
    }
  };

  if (authLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-x-auto overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>

      <BottomNavigation activeView={activeView} onViewChange={setActiveView} />
    </div>
  );
};

export default Index;
