export interface Goal {
  id: string;
  userId?: string;
  title: string;
  targetDate: string;
  description?: string;
  tasks: string[];
  subtaskIds?: string[]; // ← Make it optional
  status?: "in-progress" | "completed";
}

export interface StreakData {
  currentStreak: number;
  lastActiveDate: string;
  completedDates: string[];
}
