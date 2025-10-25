import { Flame, TrendingUp, Calendar } from "lucide-react";
import { Task } from "@/types/task";
import { Goal, StreakData } from "@/types/goal";
import { Progress } from "./ui/progress";
import { cn } from "@/lib/utils";

interface ProductivityTrackerProps {
  tasks: Task[];
  goals: Goal[];
  streakData: StreakData;
}

const ProductivityTracker = ({ tasks, goals, streakData }: ProductivityTrackerProps) => {
  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  
  // Calculate goal completion
  const calculateGoalProgress = (goal: Goal) => {
    if (goal.subtaskIds.length === 0) return 0;
    const completedSubtasks = goal.subtaskIds.filter((taskId) =>
      tasks.find((t) => t.id === taskId)?.completed
    ).length;
    return (completedSubtasks / goal.subtaskIds.length) * 100;
  };
  
  const completedGoals = goals.filter((g) => calculateGoalProgress(g) === 100).length;
  const totalGoals = goals.length;
  
  // Overall progress includes both tasks and goals
  const taskWeight = 0.5;
  const goalWeight = 0.5;
  const taskProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const goalProgress = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;
  const completionPercentage = (taskProgress * taskWeight) + (goalProgress * goalWeight);

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const hasActivity = streakData.completedDates.includes(dateStr);
      days.push({ date: dateStr, hasActivity, label: date.toLocaleDateString('en-US', { weekday: 'short' }) });
    }
    return days;
  };

  const last7Days = getLast7Days();

  return (
    <div className="space-y-6 fade-in">
      <h2 className="text-3xl font-bold gradient-text flex items-center gap-2">
        <TrendingUp className="h-8 w-8" />
        Productivity Stats
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Streak Tracker */}
        <div className="glass-card p-8 space-y-6 smooth-transition hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)] hover:-translate-y-1 border border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground/90">Current Streak</h3>
            <Flame className="h-6 w-6 text-accent" />
          </div>
          
          <div className="relative flex items-center justify-center">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                  fill="none"
                  className="opacity-20"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - Math.min(streakData.currentStreak / 30, 1))}`}
                  className="smooth-transition"
                  style={{ filter: 'drop-shadow(0 0 10px hsl(var(--accent)))' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(329, 97%, 60%)" />
                    <stop offset="100%" stopColor="hsl(280, 87%, 55%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold gradient-text">{streakData.currentStreak}</span>
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-white/10">
            <span className="text-sm text-muted-foreground">Keep it going! 🎯</span>
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="glass-card p-8 space-y-6 smooth-transition hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:-translate-y-1 border border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground/90">Weekly Activity</h3>
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          
          <div className="flex justify-between items-end h-32 gap-2">
            {last7Days.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className={cn(
                    "w-full rounded-lg smooth-transition",
                    day.hasActivity 
                      ? "bg-gradient-to-t from-[hsl(329,97%,60%)] to-[hsl(280,87%,55%)] shadow-[0_0_15px_hsl(329,97%,60%/0.4)]" 
                      : "bg-muted/20"
                  )}
                  style={{ 
                    height: day.hasActivity ? '100%' : '20%',
                    transition: 'all 0.4s ease-in-out'
                  }}
                />
                <span className="text-xs text-muted-foreground">{day.label}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Overall Progress</span>
              <span className="text-sm font-semibold gradient-text">{Math.round(completionPercentage)}%</span>
            </div>
            <Progress 
              value={completionPercentage} 
              className="h-2.5 glass-card border border-white/10" 
            />
          </div>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="glass-card p-6 text-center space-y-2 border border-white/10 shadow-[0_0_25px_hsl(var(--secondary)/0.2)] smooth-transition hover:shadow-[0_0_35px_hsl(var(--secondary)/0.3)]">
        <p className="text-lg font-medium gradient-text italic">
          "Success is the sum of small efforts repeated day in and day out."
        </p>
        <p className="text-sm text-muted-foreground">
          Last active: {new Date(streakData.lastActiveDate).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default ProductivityTracker;