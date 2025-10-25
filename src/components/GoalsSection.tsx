import { useState, useEffect } from "react";
import { Plus, Target, Calendar, CheckCircle2, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Task } from "@/types/task";
import { Progress } from "./ui/progress";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Dialog } from "./ui/dialog";
import { useGoals } from "@/contexts/GoalsContext";
import { useAuth } from "@/contexts/AuthContext";

interface GoalsSectionProps {
  tasks: Task[];
  onToggleSubtask: (taskId: string) => void;
}

const GoalsSection = ({ tasks, onToggleSubtask }: GoalsSectionProps) => {
  const { user } = useAuth();
  const { goals, isLoading, fetchGoals, addGoal, updateGoal, deleteGoal } = useGoals();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [expandedGoalId, setExpandedGoalId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "in-progress" | "completed">("in-progress");

  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [newGoalDescription, setNewGoalDescription] = useState("");
  const [customTaskInput, setCustomTaskInput] = useState("");
  const [customTasks, setCustomTasks] = useState<string[]>([]);

  useEffect(() => {
    if (user?.id) fetchGoals(user.id);
  }, [user?.id, fetchGoals]);

  const handleAddGoal = () => {
    if (newGoalTitle.trim() && newGoalTarget && user?.id) {
      addGoal({
        userId: user.id,
        title: newGoalTitle,
        targetDate: newGoalTarget,
        description: newGoalDescription,
        tasks: customTasks,
      })
        .then(() => {
          setNewGoalTitle("");
          setNewGoalTarget("");
          setNewGoalDescription("");
          setCustomTaskInput("");
          setCustomTasks([]);
          setIsAddDialogOpen(false);
          toast.success("Goal added successfully!");
        })
        .catch(() => {
          toast.error("Failed to add goal");
        });
    }
  };

  const handleDeleteGoal = (goalId: string) => {
    deleteGoal(goalId)
      .then(() => toast.success("Goal deleted"))
      .catch(() => toast.error("Failed to delete goal"));
  };

  const calculateProgress = (goal: any) => {
    if (!goal.tasks?.length) return 0;
    const completed = goal.tasks.filter((taskId: string) =>
      tasks.find((t) => t.id === taskId)?.completed
    ).length;
    return (completed / goal.tasks.length) * 100;
  };

  const filteredGoals = goals.filter((goal) => {
    const progress = calculateProgress(goal);
    const today = new Date().toISOString().split("T")[0];
    const targetDate = new Date(goal.targetDate).toISOString().split("T")[0];
    const isNotPastDue = targetDate >= today;

    if (filter === "completed") return progress === 100;
    if (filter === "in-progress") return progress < 100 && isNotPastDue;
    return true;
  });

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold gradient-text flex items-center gap-2">
          <Target className="h-8 w-8" />
          Goals
        </h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] hover:shadow-[0_0_25px_hsl(280,87%,55%/0.6)] smooth-transition hover:scale-105">
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border border-white/10 shadow-[0_0_50px_hsl(var(--primary)/0.3)] scale-in">
            <DialogHeader>
              <DialogTitle className="gradient-text text-xl">Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input
                  id="goal-title"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  placeholder="e.g., Complete Project X"
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                />
              </div>
              <div>
                <Label htmlFor="goal-target">Target Date</Label>
                <Input
                  id="goal-target"
                  type="date"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                />
              </div>
              <div>
                <Label htmlFor="goal-description">Description (optional)</Label>
                <Textarea
                  id="goal-description"
                  value={newGoalDescription}
                  onChange={(e) => setNewGoalDescription(e.target.value)}
                  placeholder="Describe your goal..."
                  className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                />
              </div>
              <div>
                <Label>Add Tasks (optional)</Label>
                <div className="mt-2 space-y-3">
                  <div className="flex gap-2">
                    <Input
                      value={customTaskInput}
                      onChange={(e) => setCustomTaskInput(e.target.value)}
                      placeholder="Enter task name..."
                      className="glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && customTaskInput.trim()) {
                          setCustomTasks([...customTasks, customTaskInput.trim()]);
                          setCustomTaskInput("");
                        }
                      }}
                    />
                    <Button
                      type="button"
                      onClick={() => {
                        if (customTaskInput.trim()) {
                          setCustomTasks([...customTasks, customTaskInput.trim()]);
                          setCustomTaskInput("");
                        }
                      }}
                      className="bg-gradient-to-r from-[hsl(329,97%,60%)] to-[hsl(280,87%,55%)] hover:shadow-[0_0_15px_hsl(329,97%,60%/0.4)] smooth-transition"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  {customTasks.length > 0 && (
                    <div className="space-y-2 max-h-40 overflow-y-auto glass-card p-3 rounded-lg border border-white/10">
                      {customTasks.map((task, index) => (
                        <div key={index} className="flex items-center justify-between glass-card p-2.5 rounded-lg hover:shadow-[0_0_10px_hsl(var(--primary)/0.2)] smooth-transition">
                          <span className="text-sm flex-1">{task}</span>
                          <button
                            type="button"
                            onClick={() => setCustomTasks(customTasks.filter((_, i) => i !== index))}
                            className="text-destructive hover:text-destructive/80 smooth-transition hover:scale-110"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <Button
                onClick={handleAddGoal}
                className="w-full bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] hover:shadow-[0_0_20px_hsl(280,87%,55%/0.5)] smooth-transition"
              >
                Create Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-2">
        {["all", "in-progress", "completed"].map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption as typeof filter)}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium smooth-transition capitalize",
              filter === filterOption
                ? "bg-gradient-to-r from-[hsl(329,97%,60%)] to-[hsl(280,87%,55%)] text-white shadow-[0_0_20px_hsl(329,97%,60%/0.4)]"
                : "glass-card hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] hover:scale-105"
            )}
          >
            {filterOption.replace("-", " ")}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          <div className="glass-card p-12 text-center space-y-2 fade-in">
            <Target className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">Loading goals...</p>
          </div>
        ) : filteredGoals.length === 0 ? (
          <div className="glass-card p-12 text-center space-y-2 fade-in">
            <Target className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No goals found</p>
          </div>
        ) : (
          filteredGoals.map((goal) => {
            const progress = calculateProgress(goal);
            const isExpanded = expandedGoalId === goal.id;

            return (
              <div
                key={goal.id}
                className="glass-card p-6 space-y-4 smooth-transition hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] slide-up border border-white/10"
              >
                <div
                  className="cursor-pointer"
                  onClick={() => setExpandedGoalId(isExpanded ? null : goal.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-xl font-semibold gradient-text">{goal.title}</h3>
                      {goal.description && (
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      )}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-medium shadow-lg",
                          progress === 100
                            ? "bg-gradient-to-r from-[hsl(152,69%,61%)] to-[hsl(195,100%,65%)] shadow-[0_0_15px_hsl(152,69%,61%/0.4)]"
                            : "bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] shadow-[0_0_15px_hsl(280,87%,55%/0.3)]"
                        )}
                      >
                        {Math.round(progress)}%
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteGoal(goal.id);
                        }}
                        className="hover:bg-destructive/20 hover:text-destructive smooth-transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Progress value={progress} className="h-2.5 glass-card border border-white/10 mt-4" />
                </div>

                {isExpanded && goal.tasks.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-white/10 fade-in">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Tasks</h4>
                    {goal.tasks.map((taskId: string) => {
                      const task = tasks.find((t) => t.id === taskId);
                      if (!task) return null;
                      return (
                        <label
                          key={taskId}
                          className="flex items-center gap-3 glass-card p-3 rounded-lg cursor-pointer hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] smooth-transition"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => onToggleSubtask(taskId)}
                            className="rounded border-primary/30 accent-primary"
                          />
                          <span className={cn("flex-1", task.completed && "line-through text-muted-foreground")}>
                            {task.title}
                          </span>
                          {task.completed && (
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default GoalsSection;
