import { Link, useLocation } from "react-router-dom";
import {
  Home, Gamepad2, Trophy, HelpCircle, Wallet, Crown, Gift,
  Users, BarChart3, Bell, Settings, ChevronLeft, ChevronRight,
  Ticket, Star, Zap, Shield
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const mainNav = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Games", icon: Gamepad2, href: "/games" },
  { label: "Results", icon: Trophy, href: "/results" },
  { label: "Levels & Rewards", icon: Crown, href: "/levels" },
  { label: "Wallet", icon: Wallet, href: "/wallet" },
  { label: "How to Play", icon: HelpCircle, href: "/how-to-play" },
];

const gameCategories = [
  { label: "Mega Millions", icon: Star },
  { label: "Super Jackpot", icon: Zap },
  { label: "Power Ball", icon: Ticket },
  { label: "Lucky 7", icon: Gift },
  { label: "Daily Draw", icon: BarChart3 },
];

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col border-r border-border bg-card/50 shrink-0 transition-all duration-300 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Collapse toggle */}
      <div className="flex justify-end p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Main navigation */}
      <nav className="px-2 space-y-1">
        {!collapsed && <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Navigation</p>}
        {mainNav.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Game categories */}
      {!collapsed && (
        <div className="px-2 mt-6">
          <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Games</p>
          <div className="space-y-1">
            {gameCategories.map((cat) => (
              <button
                key={cat.label}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors w-full text-left"
              >
                <cat.icon className="w-4 h-4 shrink-0" />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Promo card */}
      {!collapsed && (
        <div className="px-3 mt-auto mb-4">
          <div className="rounded-xl bg-primary/10 border border-primary/20 p-4">
            <Shield className="w-6 h-6 text-primary mb-2" />
            <p className="text-sm font-semibold text-foreground mb-1">Secure & Trusted</p>
            <p className="text-xs text-muted-foreground">256-bit SSL encryption. Licensed & regulated platform.</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default AppSidebar;
