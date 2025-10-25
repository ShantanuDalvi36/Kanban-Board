import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Task, ColumnId } from "@/types/task";
import { toast } from "sonner";

const API_BASE_URL = "http://localhost:8080/api/tasks";

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  addTask: (columnId: ColumnId, title: string) => Promise<void>;
  toggleTask: (taskId: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  editTask: (taskId: string, newTitle: string) => Promise<void>;
  moveTask: (taskId: string, newColumnId: ColumnId) => Promise<void>;
  refreshTasks: () => Promise<void>;
  getTasksByColumn: (columnId: ColumnId) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
  userId: number;
}

export const TaskProvider = ({ children, userId }: TaskProviderProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [userId]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/user/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = await response.json();
      const mappedTasks = data.map((task: any) => ({
        id: task.id.toString(),
        title: task.title,
        completed: task.completed,
        completedOn: task.completedOn,
        columnId: task.columnId as ColumnId,
        userId: task.userId,
      }));
      setTasks(mappedTasks);
    } catch (error) {
      console.error("Error loading tasks:", error);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (columnId: ColumnId, title: string) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          title,
          completed: false,
          columnId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      const data = await response.json();
      const newTask: Task = {
        id: data.id.toString(),
        title: data.title,
        completed: data.completed,
        completedOn: data.completedOn,
        columnId: data.columnId as ColumnId,
        userId: data.userId,
      };

      setTasks([...tasks, newTask]);
      toast.success("Task added successfully!");
    } catch (error) {
      console.error("Error adding task:", error);
      toast.error("Failed to add task");
      throw error;
    }
  };

  const toggleTask = async (taskId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${taskId}/toggle`, {
        method: "PATCH",
      });

      if (!response.ok) {
        throw new Error("Failed to toggle task");
      }

      const data = await response.json();
      const updatedTask: Task = {
        id: data.id.toString(),
        title: data.title,
        completed: data.completed,
        completedOn: data.completedOn,
        columnId: data.columnId as ColumnId,
        userId: data.userId,
      };

      setTasks(tasks.map((t) => (t.id === taskId ? updatedTask : t)));
      toast.success(updatedTask.completed ? "Task completed!" : "Task reopened");
    } catch (error) {
      console.error("Error toggling task:", error);
      toast.error("Failed to toggle task");
      throw error;
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks(tasks.filter((t) => t.id !== taskId));
      toast.success("Task deleted successfully!");
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error("Failed to delete task");
      throw error;
    }
  };

  const editTask = async (taskId: string, newTitle: string) => {
    try {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;

      const response = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle,
          completed: task.completed,
          completedOn: task.completedOn,
          columnId: task.columnId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const data = await response.json();
      const updatedTask: Task = {
        id: data.id.toString(),
        title: data.title,
        completed: data.completed,
        completedOn: data.completedOn,
        columnId: data.columnId as ColumnId,
        userId: data.userId,
      };

      setTasks(tasks.map((t) => (t.id === taskId ? updatedTask : t)));
      toast.success("Task updated successfully!");
    } catch (error) {
      console.error("Error updating task:", error);
      toast.error("Failed to update task");
      throw error;
    }
  };

  const moveTask = async (taskId: string, newColumnId: ColumnId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${taskId}/move?columnId=${newColumnId}`, {
        method: "PATCH",
      });

      if (!response.ok) {
        throw new Error("Failed to move task");
      }

      const data = await response.json();
      const movedTask: Task = {
        id: data.id.toString(),
        title: data.title,
        completed: data.completed,
        completedOn: data.completedOn,
        columnId: data.columnId as ColumnId,
        userId: data.userId,
      };

      setTasks(tasks.map((t) => (t.id === taskId ? movedTask : t)));
      toast.success("Task moved successfully!");
    } catch (error) {
      console.error("Error moving task:", error);
      toast.error("Failed to move task");
      throw error;
    }
  };

  const refreshTasks = async () => {
    await loadTasks();
  };

  const getTasksByColumn = (columnId: ColumnId): Task[] => {
    return tasks.filter((task) => task.columnId === columnId);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        addTask,
        toggleTask,
        deleteTask,
        editTask,
        moveTask,
        refreshTasks,
        getTasksByColumn,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};
