import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserRound, Shield, LogIn, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Landing() {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ 
    email: "", 
    password: "", 
    firstName: "", 
    lastName: "" 
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Login successful",
        description: "Welcome back!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: () => {
      toast({
        title: "Login failed", 
        description: "Invalid email or password",
        variant: "destructive",
      });
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (userData: { email: string; password: string; firstName: string; lastName: string }) => {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Signup failed");
      }
      return response.json();
    },
    onSuccess: (data) => {
      if (data.requiresVerification) {
        toast({
          title: "Account created successfully",
          description: "Please check your email and click the verification link before logging in.",
        });
      } else {
        toast({
          title: "Account created successfully",
          description: "Welcome! You can now access all features.",
        });
        queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Signup failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      toast({
        title: "Missing information",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate(loginForm);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupForm.email || !signupForm.password) {
      toast({
        title: "Missing information",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }
    if (signupForm.password.length < 6) {
      toast({
        title: "Password too short",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }
    signupMutation.mutate(signupForm);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="flex min-h-screen">
        {/* Left side - Hero content */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-lg">
            <div className="mb-8">
              <UserRound className="h-12 w-12 text-primary mb-4" />
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Men's Health Guide
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Comprehensive education on PDE5 inhibitor non-responsiveness
              </p>
            </div>

            <Card className="border shadow-sm">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-card-foreground">
                    Welcome
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Access evidence-based medical education and personalized 
                    guidance for healthcare providers and patients.
                  </p>
                </div>

                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login" data-testid="tab-login">
                      <LogIn className="mr-2 h-4 w-4" />
                      Login
                    </TabsTrigger>
                    <TabsTrigger value="signup" data-testid="tab-signup">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Create Account
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="space-y-4">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="Enter your email"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                          data-testid="input-login-email"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="Enter your password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                          data-testid="input-login-password"
                          required
                        />
                      </div>
                      <Button 
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={loginMutation.isPending}
                        data-testid="button-submit-login"
                      >
                        {loginMutation.isPending ? "Logging in..." : "Login"}
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup" className="space-y-4">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="signup-firstName">First Name</Label>
                          <Input
                            id="signup-firstName"
                            type="text"
                            placeholder="First name"
                            value={signupForm.firstName}
                            onChange={(e) => setSignupForm(prev => ({ ...prev, firstName: e.target.value }))}
                            data-testid="input-signup-firstName"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signup-lastName">Last Name</Label>
                          <Input
                            id="signup-lastName"
                            type="text"
                            placeholder="Last name"
                            value={signupForm.lastName}
                            onChange={(e) => setSignupForm(prev => ({ ...prev, lastName: e.target.value }))}
                            data-testid="input-signup-lastName"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="Enter your email"
                          value={signupForm.email}
                          onChange={(e) => setSignupForm(prev => ({ ...prev, email: e.target.value }))}
                          data-testid="input-signup-email"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="Enter your password (min 6 characters)"
                          value={signupForm.password}
                          onChange={(e) => setSignupForm(prev => ({ ...prev, password: e.target.value }))}
                          data-testid="input-signup-password"
                          required
                          minLength={6}
                        />
                      </div>
                      <Button 
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={signupMutation.isPending}
                        data-testid="button-submit-signup"
                      >
                        {signupMutation.isPending ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="text-sm text-muted-foreground space-y-4">
                    <div>
                      <p className="font-semibold mb-2">For Healthcare Providers:</p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Evidence-based treatment strategies</li>
                        <li>Patient assessment tools</li>
                        <li>Clinical decision support</li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-semibold mb-2">For Patients:</p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Educational resources</li>
                        <li>Treatment options overview</li>
                        <li>AI-powered Q&A support</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 text-center">
              <p className="text-xs text-muted-foreground flex items-center justify-center">
                <Shield className="mr-1 h-3 w-3" />
                Secure authentication • HIPAA-aware design • Educational purposes only
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Medical illustration */}
        <div className="hidden lg:block lg:flex-1 relative bg-muted">
          <img 
            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=800" 
            alt="Medical professional consultation" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-primary/10"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <Card className="bg-card/95 backdrop-blur-sm border shadow-lg">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-card-foreground text-center mb-3 sm:mb-4 leading-tight">
                  Professional Medical Education
                </h3>
                <p className="text-sm sm:text-base lg:text-lg text-card-foreground/90 text-center leading-relaxed max-w-prose mx-auto">
                  Evidence-based content designed for healthcare professionals 
                  and informed patients seeking comprehensive understanding of 
                  treatment options.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}