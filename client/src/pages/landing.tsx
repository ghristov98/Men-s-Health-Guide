import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserRound, Shield, Github } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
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

                <Button 
                  onClick={handleLogin}
                  className="w-full"
                  size="lg"
                  data-testid="button-login"
                >
                  <Github className="mr-3 h-5 w-5" />
                  Continue with Replit
                </Button>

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
            <Card className="bg-card/95 backdrop-blur-sm border">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground">
                  Professional Medical Education
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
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
