import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { notifications } from "@/lib/notifications";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    notifications.success("تم إرسال رسالتك بنجاح!", {
      description: "سنتواصل معك قريباً"
    });
  };

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">تواصل معي</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>أرسل رسالة</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم</Label>
                <Input id="name" placeholder="أدخل اسمك" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" placeholder="your@email.com" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">الرسالة</Label>
                <Textarea 
                  id="message" 
                  placeholder="اكتب رسالتك هنا..." 
                  rows={6}
                  required 
                />
              </div>
              
              <Button type="submit" className="w-full bg-primary hover:bg-accent">
                إرسال الرسالة
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
