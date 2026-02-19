import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/notifications";
import { CheckCircle, XCircle, AlertTriangle, Info, Loader2 } from "lucide-react";

export default function NotificationsDemo() {
  const handleSuccessNotification = () => {
    notifications.success("تم الحفظ بنجاح!", {
      description: "تم حفظ التغييرات في قاعدة البيانات"
    });
  };

  const handleErrorNotification = () => {
    notifications.error("حدث خطأ أثناء العملية", {
      description: "يرجى المحاولة مرة أخرى لاحقاً"
    });
  };

  const handleWarningNotification = () => {
    notifications.warning("تحذير: يرجى التحقق من البيانات", {
      description: "بعض الحقول قد تحتوي على أخطاء"
    });
  };

  const handleInfoNotification = () => {
    notifications.info("معلومة مفيدة", {
      description: "يمكنك استخدام اختصارات لوحة المفاتيح لتسريع العمل"
    });
  };

  const handleActionNotification = () => {
    notifications.withAction("تم حذف المقالة", {
      description: "هل تريد التراجع عن هذا الإجراء؟",
      actionLabel: "تراجع",
      onAction: () => {
        notifications.success("تم التراجع عن الحذف");
      }
    });
  };

  const handleLoadingNotification = () => {
    const toastId = notifications.loading("جاري التحميل...");
    
    setTimeout(() => {
      notifications.dismiss(toastId);
      notifications.success("اكتمل التحميل!");
    }, 3000);
  };

  const handlePromiseNotification = () => {
    const promise = new Promise((resolve) => {
      setTimeout(resolve, 3000);
    });

    notifications.promise(promise, {
      loading: "جاري رفع الملف...",
      success: "تم رفع الملف بنجاح!",
      error: "فشل رفع الملف"
    });
  };

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-4">نظام الإشعارات المخصص</h1>
        <p className="text-lg text-muted-foreground mb-12">
          تجربة جميع أنواع الإشعارات المتاحة في الموقع
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Success Notification */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <CardTitle>إشعار نجاح</CardTitle>
              </div>
              <CardDescription>يظهر عند إتمام عملية بنجاح</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleSuccessNotification} className="w-full bg-green-600 hover:bg-green-700">
                عرض إشعار النجاح
              </Button>
            </CardContent>
          </Card>

          {/* Error Notification */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                <CardTitle>إشعار خطأ</CardTitle>
              </div>
              <CardDescription>يظهر عند حدوث خطأ</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleErrorNotification} className="w-full bg-red-600 hover:bg-red-700">
                عرض إشعار الخطأ
              </Button>
            </CardContent>
          </Card>

          {/* Warning Notification */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <CardTitle>إشعار تحذير</CardTitle>
              </div>
              <CardDescription>يظهر للتنبيه على أمر مهم</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleWarningNotification} className="w-full bg-amber-600 hover:bg-amber-700">
                عرض إشعار التحذير
              </Button>
            </CardContent>
          </Card>

          {/* Info Notification */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                <CardTitle>إشعار معلومات</CardTitle>
              </div>
              <CardDescription>يظهر لعرض معلومة مفيدة</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleInfoNotification} className="w-full bg-blue-600 hover:bg-blue-700">
                عرض إشعار المعلومات
              </Button>
            </CardContent>
          </Card>

          {/* Action Notification */}
          <Card>
            <CardHeader>
              <CardTitle>إشعار مع إجراء</CardTitle>
              <CardDescription>يحتوي على زر للتفاعل</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleActionNotification} className="w-full bg-purple-600 hover:bg-purple-700">
                عرض إشعار مع زر
              </Button>
            </CardContent>
          </Card>

          {/* Loading Notification */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 text-gray-600 animate-spin" />
                <CardTitle>إشعار تحميل</CardTitle>
              </div>
              <CardDescription>يظهر أثناء انتظار عملية</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleLoadingNotification} className="w-full bg-gray-600 hover:bg-gray-700">
                عرض إشعار التحميل
              </Button>
            </CardContent>
          </Card>

          {/* Promise Notification */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>إشعار Promise</CardTitle>
              <CardDescription>يتتبع حالة عملية غير متزامنة (تحميل → نجاح/فشل)</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handlePromiseNotification} className="w-full bg-indigo-600 hover:bg-indigo-700">
                عرض إشعار Promise
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Code Examples */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>أمثلة الاستخدام في الكود</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-secondary p-4 rounded-lg font-mono text-sm" dir="ltr">
              <p className="text-green-600">// إشعار نجاح</p>
              <p>notifications.success("تم الحفظ بنجاح!");</p>
            </div>
            
            <div className="bg-secondary p-4 rounded-lg font-mono text-sm" dir="ltr">
              <p className="text-green-600">// إشعار مع وصف</p>
              <p>notifications.error("حدث خطأ", {"{"}</p>
              <p className="mr-4">description: "يرجى المحاولة لاحقاً"</p>
              <p>{"}"});</p>
            </div>
            
            <div className="bg-secondary p-4 rounded-lg font-mono text-sm" dir="ltr">
              <p className="text-green-600">// إشعار مع إجراء</p>
              <p>notifications.withAction("تم الحذف", {"{"}</p>
              <p className="mr-4">actionLabel: "تراجع",</p>
              <p className="mr-4">onAction: () =&gt; console.log("تراجع")</p>
              <p>{"}"});</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
