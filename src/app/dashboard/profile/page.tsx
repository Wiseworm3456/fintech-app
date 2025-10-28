"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  User, 
  Shield, 
  Wallet, 
  Bell, 
  HelpCircle, 
  FileText, 
  LogOut,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Settings,
  Activity
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/hooks/use-auth";

export default function ProfilePage() {
  const { user, logOut } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await logOut();
      // Redirect to login page after successful sign out
      router.push('/auth/login');
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock user data - will be replaced with real data from database
  const userProfile = {
    firstName: user?.first_name || "John",
    lastName: user?.last_name || "Doe",
    email: user?.email || "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY 10001",
    dateOfBirth: "1990-05-15",
    kycStatus: "verified",
    memberSince: "2023-01-15"
  };

  const getKycStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "text-green-600 bg-green-50";
      case "pending":
        return "text-yellow-600 bg-yellow-50";
      case "rejected":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getKycStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "pending":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case "rejected":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with User Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Hello {userProfile.firstName}!
          </h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={getKycStatusColor(userProfile.kycStatus)}>
            {getKycStatusIcon(userProfile.kycStatus)}
            <span className="ml-1 capitalize">{userProfile.kycStatus}</span>
          </Badge>
        </div>
      </div>

      {/* User Profile Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile Information
          </CardTitle>
          <CardDescription>
            Your personal information and account details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{userProfile.firstName} {userProfile.lastName}</p>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{userProfile.email}</p>
                  <p className="text-xs text-muted-foreground">Email Address</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{userProfile.phone}</p>
                  <p className="text-xs text-muted-foreground">Phone Number</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{userProfile.address}</p>
                  <p className="text-xs text-muted-foreground">Address</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{userProfile.dateOfBirth}</p>
                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Member since {userProfile.memberSince}</p>
                  <p className="text-xs text-muted-foreground">Account Created</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Settings
        </h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <User className="h-8 w-8 text-blue-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Profile</h3>
                  <p className="text-sm text-muted-foreground">Update your personal information</p>
                </div>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Security</h3>
                  <p className="text-sm text-muted-foreground">Password, 2FA, and security settings</p>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Wallet className="h-8 w-8 text-purple-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Accounts</h3>
                  <p className="text-sm text-muted-foreground">Manage your connected accounts</p>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Bell className="h-8 w-8 text-orange-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Notifications</h3>
                  <p className="text-sm text-muted-foreground">Email and push notification preferences</p>
                </div>
                <Button variant="outline" size="sm">Configure</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Info Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <HelpCircle className="h-5 w-5" />
          Info
        </h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Activity className="h-8 w-8 text-blue-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Activity Log</h3>
                  <p className="text-sm text-muted-foreground">View your account activity and history</p>
                </div>
                <Button variant="outline" size="sm">View Log</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <FileText className="h-8 w-8 text-green-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Documents</h3>
                  <p className="text-sm text-muted-foreground">Access your statements and documents</p>
                </div>
                <Button variant="outline" size="sm">View Docs</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support Box */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Mail className="h-8 w-8 text-blue-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Contact Us</h3>
                  <p className="text-sm text-muted-foreground">Get in touch with our team</p>
                </div>
                <Button variant="outline" size="sm">Contact</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-8 w-8 text-green-600" />
                <div className="flex-1">
                  <h3 className="font-medium">Help Center</h3>
                  <p className="text-sm text-muted-foreground">Browse our help articles</p>
                </div>
                <Button variant="outline" size="sm">Browse</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sign Out Button */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LogOut className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-medium text-red-900">Sign Out</h3>
                <p className="text-sm text-red-700">End your current session and log out of your account</p>
              </div>
            </div>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white border-0"
              onClick={handleSignOut}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing Out...
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
