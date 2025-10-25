import { useState } from "react";
import { Plus, Inbox as InboxIcon } from "lucide-react";
import { Task, ColumnId } from "@/types/task";
import TaskCard from "./TaskCard";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface KanbanColumnProps {
  id: ColumnId;
  title: string;
  tasks: Task[];
  onAddTask: (columnId: ColumnId, title: string) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (taskId: string, newTitle: string) => void;
  onDragStart: (taskId: string) => void;
  onDragEnd: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (columnId: ColumnId) => void;
}

const KanbanColumn = ({
  id,
  title,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}: KanbanColumnProps) => {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(id, newTaskTitle);
      setNewTaskTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTask();
    } else if (e.key === "Escape") {
      setIsAdding(false);
      setNewTaskTitle("");
    }
  };

  return (
    <div
      className="glass-card p-5 min-w-[320px] max-w-[320px] flex flex-col gap-4 smooth-transition glow-hover border border-white/10 shadow-[0_0_30px_hsl(var(--primary)/0.15)] fade-in"
      onDragOver={onDragOver}
      onDrop={() => onDrop(id)}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {id === "inbox" && <InboxIcon className="h-5 w-5 text-primary" />}
          <h3 className="text-lg font-semibold gradient-text">{title}</h3>
        </div>
        <span className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-sm font-medium rounded-full border border-primary/30 shadow-[0_0_10px_hsl(var(--primary)/0.2)]">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto max-h-[calc(100vh-300px)] pr-1 custom-scrollbar">
        {tasks.map((task) => (
          <div key={task.id} className="slide-up">
            <TaskCard
              id={task.id}
              title={task.title}
              completed={task.completed}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          </div>
        ))}
      </div>

      {isAdding ? (
        <div className="flex gap-2 slide-up">
          <Input
            type="text"
            placeholder="Enter task title..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 glass-card border-primary/30 focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)] smooth-transition"
            autoFocus
          />
          <Button
            onClick={handleAddTask}
            size="sm"
            className="bg-gradient-to-r from-[hsl(280,87%,55%)] to-[hsl(210,100%,66%)] hover:shadow-[0_0_20px_hsl(280,87%,55%/0.5)] smooth-transition hover:scale-105"
          >
            Add
          </Button>
        </div>
      ) : (
        <Button
          onClick={() => setIsAdding(true)}
          variant="ghost"
          className="w-full justify-start gap-2 glass-card hover:bg-gradient-to-r hover:from-[hsl(280,87%,55%)]/20 hover:to-[hsl(210,100%,66%)]/20 hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] smooth-transition hover:scale-102"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      )}
    </div>
  );
};

export default KanbanColumn;
