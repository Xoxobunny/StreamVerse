
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc } from "firebase/firestore";
import { useAuth, useFirestore, useUser, setDocumentNonBlocking } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user } = useUser();

  // Only redirect to home if the user is already logged in and we are NOT in a registration process
  useEffect(() => {
    if (user && !loading) {
      router.push("/");
    }
  }, [user, router, loading]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      
      const newUser = userCredential.user;
      
      // Store user details in Firestore using the schema defined in backend.json
      setDocumentNonBlocking(
        doc(firestore, "users", newUser.uid), 
        {
          id: newUser.uid,
          username: formData.username,
          email: formData.email,
          phoneNumber: formData.phone,
          registrationDate: new Date().toISOString(),
        },
        { merge: true }
      );

      toast({
        title: "Registration Successful",
        description: "Your account has been created. Please sign in with your credentials.",
      });

      // Sign out immediately so the user can go to the login page
      await signOut(auth);
      router.push("/login");

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
      });
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-[url('https://picsum.photos/seed/register-bg/1920/1080')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70" />
      
      <div className="absolute top-8 left-8">
        <Link href="/" className="text-3xl font-bold tracking-tighter text-primary font-headline">
          STREAM<span className="text-accent">VERSE</span>
        </Link>
      </div>

      <Card className="w-full max-w-lg bg-black/85 border-none backdrop-blur-sm relative z-10 p-10">
        <CardHeader className="space-y-1 px-0 pb-6">
          <CardTitle className="text-3xl font-bold font-headline text-white">Create Account</CardTitle>
          <p className="text-muted-foreground">Join the elite streaming universe today.</p>
        </CardHeader>
        <CardContent className="px-0">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-xs text-muted-foreground uppercase tracking-widest">Username</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="CinematicExplorer"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="bg-muted/20 border-border/40 h-12 focus-visible:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-xs text-muted-foreground uppercase tracking-widest">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-muted/20 border-border/40 h-12 focus-visible:ring-primary"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs text-muted-foreground uppercase tracking-widest">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="bg-muted/20 border-border/40 h-12 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" title="Password" className="text-xs text-muted-foreground uppercase tracking-widest">Create Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={handleChange}
                className="bg-muted/20 border-border/40 h-12 focus-visible:ring-primary"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 mt-4 text-lg font-bold bg-primary hover:bg-primary/90 transition-all"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Join StreamVerse"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="px-0 pt-6">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-white font-semibold hover:underline">
              Sign in.
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
