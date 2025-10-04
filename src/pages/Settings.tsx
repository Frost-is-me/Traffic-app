import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          إعدادات الحساب والتفضيلات
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Officer Information</CardTitle>
          <CardDescription>Update your officer profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Officer Name</Label>
            <Input id="name" placeholder="Enter your name" defaultValue="Ahmed Al-Baghdadi" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="badge">Badge Number</Label>
            <Input id="badge" placeholder="Enter badge number" defaultValue="ITP-12345" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="station">Station</Label>
            <Input id="station" placeholder="Enter station" defaultValue="Baghdad Central" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure violation and alert notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push">Violation Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Real-time alerts for new violations
              </p>
            </div>
            <Switch id="push" defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-notif">Email Reports</Label>
              <p className="text-sm text-muted-foreground">
                Daily summary reports via email
              </p>
            </div>
            <Switch id="email-notif" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms">SMS Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Critical alerts via SMS
              </p>
            </div>
            <Switch id="sms" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your app experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Enable dark mode theme</p>
            </div>
            <Switch id="dark-mode" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="arabic">Arabic Language</Label>
              <p className="text-sm text-muted-foreground">Use Arabic as primary language</p>
            </div>
            <Switch id="arabic" defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
