import { useState } from "react";
import { Trash2, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  id: string;
  title: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
}

const TaskCard = ({
  id,
  title,
  completed,
  onToggle,
  onDelete,
  onEdit,
  onDragStart,
  onDragEnd,
}: TaskCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(title);
  const [isCompleting, setIsCompleting] = useState(false);

  const handleEdit = () => {
    if (editValue.trim() && editValue !== title) {
      onEdit(id, editValue);
    }
    setIsEditing(false);
  };

  const handleToggle = () => {
    setIsCompleting(true);
    setTimeout(() => {
      onToggle(id);
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setEditValue(title);
      setIsEditing(false);
    }
  };

  return (
    <div
      draggable={!isEditing}
      onDragStart={() => onDragStart(id)}
      onDragEnd={onDragEnd}
      className={cn(
        "glass-card p-4 smooth-transition cursor-move border border-white/10 group",
        "hover:shadow-[0_0_25px_hsl(var(--primary)/0.3)] hover:-translate-y-1",
        completed && "opacity-75",
        isCompleting && "scale-in"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={handleToggle}
          className={cn(
            "mt-0.5 h-5 w-5 rounded-md border-2 smooth-transition flex items-center justify-center flex-shrink-0",
            completed
              ? "bg-gradient-to-br from-primary to-secondary border-primary shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
              : "border-muted-foreground/50 hover:border-primary hover:shadow-[0_0_10px_hsl(var(--primary)/0.3)]"
          )}
        >
          {completed && (
            <Check className="h-3 w-3 text-white animate-[checkmark_0.3s_ease-in-out]" />
          )}
        </button>

        {isEditing ? (
          <Input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyDown}
            className="flex-1 h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm glass-card px-2 py-1"
            autoFocus
          />
        ) : (
          <p
            onClick={() => setIsEditing(true)}
            className={cn(
              "flex-1 text-sm cursor-text smooth-transition",
              completed && "line-through text-muted-foreground"
            )}
          >
            {title}
          </p>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(id)}
          className="opacity-0 group-hover:opacity-100 h-7 w-7 p-0 hover:bg-destructive/20 hover:text-destructive smooth-transition hover:scale-110"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
};

export default TaskCard;
