
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAuth, useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Invalid credentials. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-[url('https://picsum.photos/seed/login-bg/1920/1080')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="absolute top-8 left-8">
        <Link href="/" className="text-3xl font-bold tracking-tighter text-primary font-headline">
          STREAM<span className="text-accent">VERSE</span>
        </Link>
      </div>

      <Card className="w-full max-w-md bg-black/80 border-none backdrop-blur-sm relative z-10 p-8">
        <CardHeader className="space-y-1 px-0 pb-6">
          <CardTitle className="text-3xl font-bold font-headline text-white">Sign In</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-muted-foreground sr-only">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-muted/30 border-none h-14 text-lg focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" title="Password" className="sr-only">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-muted/30 border-none h-14 text-lg focus-visible:ring-primary"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 transition-all"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="px-0 pt-8 flex flex-col space-y-4 items-start">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <input type="checkbox" id="remember" className="rounded bg-muted/40 border-none" />
            <label htmlFor="remember" className="text-sm">Remember me</label>
            <span className="text-sm cursor-pointer hover:underline ml-auto">Need help?</span>
          </div>
          <p className="text-muted-foreground mt-4">
            New to StreamVerse?{" "}
            <Link href="/register" className="text-white font-semibold hover:underline">
              Sign up now.
            </Link>
          </p>
          <p className="text-[10px] text-muted-foreground/60">
            This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
