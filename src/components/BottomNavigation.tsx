import { Inbox, Calendar, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const BottomNavigation = ({ activeView, onViewChange }: BottomNavigationProps) => {
  const navItems = [
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "planner", label: "Planner", icon: Calendar },
    { id: "board", label: "Board", icon: LayoutGrid },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 fade-in">
      <div className="glass-card px-2 py-2 rounded-full flex items-center gap-1 shadow-[0_0_40px_hsl(var(--primary)/0.3)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "px-6 py-3 rounded-full smooth-transition flex items-center gap-2 font-medium relative",
                activeView === item.id
                  ? "bg-gradient-to-r from-[hsl(329,97%,60%)] to-[hsl(280,87%,55%)] text-white shadow-[0_0_20px_hsl(329,97%,60%/0.5)] scale-105"
                  : "text-foreground/70 hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
              )}
            >
              <Icon className={cn(
                "h-4 w-4 smooth-transition",
                activeView === item.id && "animate-bounce"
              )} />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
