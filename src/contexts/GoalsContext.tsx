import { createContext, useContext, useState, ReactNode } from "react";

const API_BASE_URL = "http://localhost:8080/api/goals";

interface Goal {
  id: string;
  userId: string;  // ✅ Changed from number to string
  title: string;
  targetDate: string;
  description: string;
  tasks: string[];
}

interface GoalsContextType {
  goals: Goal[];
  isLoading: boolean;
  fetchGoals: (userId: string) => Promise<void>;  // ✅ Changed parameter type
  addGoal: (goal: Omit<Goal, "id">) => Promise<void>;
  updateGoal: (id: string, goal: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

export const GoalsProvider = ({ children }: { children: ReactNode }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchGoals = async (userId: string) => {  // ✅ Changed parameter type
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/user/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch goals");
      }
      const data = await response.json();
      setGoals(data);
    } catch (error) {
      console.error("Error fetching goals:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addGoal = async (goal: Omit<Goal, "id">) => {
    setIsLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(goal),
      });

      if (!response.ok) {
        throw new Error("Failed to add goal");
      }

      const newGoal = await response.json();
      setGoals((prev) => [...prev, newGoal]);
    } catch (error) {
      console.error("Error adding goal:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateGoal = async (id: string, goalDetails: Partial<Goal>) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(goalDetails),
      });

      if (!response.ok) {
        throw new Error("Failed to update goal");
      }

      const updatedGoal = await response.json();
      setGoals((prev) =>
        prev.map((goal) => (goal.id === id ? updatedGoal : goal))
      );
    } catch (error) {
      console.error("Error updating goal:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteGoal = async (id: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete goal");
      }

      setGoals((prev) => prev.filter((goal) => goal.id !== id));
    } catch (error) {
      console.error("Error deleting goal:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GoalsContext.Provider
      value={{
        goals,
        isLoading,
        fetchGoals,
        addGoal,
        updateGoal,
        deleteGoal,
      }}
    >
      {children}
    </GoalsContext.Provider>
  );
};

export const useGoals = () => {
  const context = useContext(GoalsContext);
  if (!context) {
    throw new Error("useGoals must be used within a GoalsProvider");
  }
  return context;
};
