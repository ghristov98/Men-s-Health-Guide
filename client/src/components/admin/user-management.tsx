import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Crown, User, Search } from "lucide-react";

export function UserManagement() {
  const [userId, setUserId] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const makeAdminMutation = useMutation({
    mutationFn: async (targetUserId: string) => {
      const response = await apiRequest("POST", `/api/admin/make-admin/${targetUserId}`);
      return response.json();
    },
    onSuccess: (data) => {
      setUserId("");
      toast({
        title: "Success",
        description: `User ${data.email || data.id} has been granted admin privileges.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      const errorMessage = (error as Error).message;
      
      if (errorMessage.includes("404")) {
        toast({
          title: "User Not Found",
          description: "The specified user ID was not found in the system.",
          variant: "destructive",
        });
      } else if (errorMessage.includes("403")) {
        toast({
          title: "Access Denied",
          description: "You don't have permission to perform this action.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to grant admin privileges. Please try again.",
          variant: "destructive",
        });
      }
    },
  });

  const handleMakeAdmin = () => {
    if (!userId.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid user ID.",
        variant: "destructive",
      });
      return;
    }

    makeAdminMutation.mutate(userId.trim());
  };

  return (
    <div className="space-y-6">
      {/* Admin Grant Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Crown className="h-5 w-5 mr-2 text-primary" />
            Grant Admin Privileges
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <User className="h-4 w-4" />
            <AlertDescription>
              Use this feature to grant admin privileges to existing users. Admin users can manage other users 
              and access administrative features. You'll need the user's unique ID from the database.
            </AlertDescription>
          </Alert>

          <div className="flex space-x-2">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Enter user ID (e.g., 12345)"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                disabled={makeAdminMutation.isPending}
                data-testid="input-user-id"
              />
            </div>
            <Button
              onClick={handleMakeAdmin}
              disabled={makeAdminMutation.isPending || !userId.trim()}
              data-testid="button-make-admin"
            >
              {makeAdminMutation.isPending ? "Processing..." : "Grant Admin"}
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            <p><strong>How to find user IDs:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>User IDs are automatically assigned during registration</li>
              <li>Check the database directly for existing user IDs</li>
              <li>Contact users directly for their profile information</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* User Search Section (Placeholder for future enhancement) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="h-5 w-5 mr-2 text-primary" />
            User Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertDescription>
              User search and listing functionality will be implemented in a future update. 
              For now, use the admin grant feature above with known user IDs.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Statistics Section (Placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle>User Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-muted-foreground">--</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-muted-foreground">--</div>
              <div className="text-sm text-muted-foreground">Admin Users</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-muted-foreground">--</div>
              <div className="text-sm text-muted-foreground">Active Today</div>
            </div>
          </div>
          <Alert className="mt-4">
            <AlertDescription>
              Detailed user statistics will be available in a future update.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
