import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Terms() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">شروط الاستخدام</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>قبول الشروط</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              باستخدامك لهذا الموقع، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>حقوق الملكية الفكرية</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              جميع المحتويات المنشورة على هذا الموقع محمية بحقوق الملكية الفكرية.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>المسؤولية</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              نسعى لتقديم معلومات دقيقة، لكننا لا نتحمل المسؤولية عن أي أخطاء قد تحدث.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
