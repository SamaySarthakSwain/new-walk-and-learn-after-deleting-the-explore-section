"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark, Home, Map, Compass, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

type User = {
  name: string;
};

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/maps", label: "Maps", icon: Map },
  { href: "/explore", label: "Explore", icon: Compass },
];

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("odishaExplorerUser");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not read from localStorage", error);
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center justify-between border-b bg-card/80 px-4 shadow-sm backdrop-blur-sm md:px-8">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Landmark className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-xl font-bold text-foreground md:text-2xl">
            Odisha Explorer
          </h1>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-4">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-foreground hover:bg-muted"
              )}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        {user && (
           <div className="flex items-center gap-3 rounded-full bg-secondary p-2 pr-4">
            <User className="h-6 w-6 text-accent" />
            <span className="text-sm font-semibold text-accent-foreground">
              {user.name}
            </span>
          </div>
        )}
      </div>
      
      {/* Mobile navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t p-2 flex justify-around">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
