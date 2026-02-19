import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Privacy() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">سياسة الخصوصية</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>جمع المعلومات</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              نحن نحترم خصوصيتك ونلتزم بحماية معلوماتك الشخصية. هذه السياسة توضح كيفية جمع واستخدام المعلومات.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>استخدام المعلومات</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              نستخدم المعلومات المجمعة لتحسين تجربتك على الموقع وتقديم محتوى أفضل يناسب احتياجاتك.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>حماية المعلومات</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              نتخذ جميع الإجراءات الأمنية اللازمة لحماية معلوماتك من الوصول غير المصرح به.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
