import { Share2, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleShare = () => {
    toast.success("Share link copied to clipboard!");
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/auth/login");
  };
  return <header className="glass-card sticky top-0 z-50 px-6 py-4 smooth-transition border-b border-white/5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold gradient-text">
          My Kanban Board
        </h1>
        
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleShare} 
            className="glass-card hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)] smooth-transition hover:scale-105"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-10 w-10 ring-2 ring-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.4)] cursor-pointer smooth-transition hover:ring-primary hover:shadow-[0_0_20px_hsl(var(--primary)/0.6)] hover:scale-105">
                <AvatarFallback className="bg-gradient-to-br from-[hsl(329,97%,60%)] to-[hsl(280,87%,55%)]">
                  <User className="h-5 w-5 text-white" />
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="glass-card border border-white/10 shadow-[0_0_30px_hsl(var(--primary)/0.2)] w-56 scale-in"
            >
              <DropdownMenuLabel className="gradient-text font-semibold">
                {user?.name || 'My Account'}
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="cursor-pointer smooth-transition hover:bg-destructive/20 focus:bg-destructive/20 hover:text-destructive focus:text-destructive"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>;
};
export default Header;