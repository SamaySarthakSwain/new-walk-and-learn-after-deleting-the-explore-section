"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Landmark, User, Hash } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (name.trim() && rollNumber.trim()) {
      const user = { name, rollNumber };
      localStorage.setItem("odishaExplorerUser", JSON.stringify(user));
      router.push("/");
    }
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Landmark className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">
              Odisha Explorer
            </CardTitle>
            <CardDescription>
              Sign in to begin your journey through heritage
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <div className="relative">
                 <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="roll-number">Roll Number</Label>
               <div className="relative">
                 <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="roll-number"
                  type="text"
                  placeholder="Enter your roll number"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full font-bold"
              onClick={handleLogin}
              disabled={!name.trim() || !rollNumber.trim()}
            >
              Login
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </main>
  );
}
