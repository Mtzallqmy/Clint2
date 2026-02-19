import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";

export default function Sitemap() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">خريطة الموقع</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>الصفحات الرئيسية</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li><Link href="/"><a className="text-muted-foreground hover:text-primary">الرئيسية</a></Link></li>
                <li><Link href="/about"><a className="text-muted-foreground hover:text-primary">من أنا</a></Link></li>
                <li><Link href="/contact"><a className="text-muted-foreground hover:text-primary">تواصل معي</a></Link></li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>التصنيفات</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li><Link href="/category/articles"><a className="text-muted-foreground hover:text-primary">مقالات</a></Link></li>
                <li><Link href="/category/medicine"><a className="text-muted-foreground hover:text-primary">عالم الطب والصيدلة</a></Link></li>
                <li><Link href="/category/tech"><a className="text-muted-foreground hover:text-primary">عالم التقنية</a></Link></li>
                <li><Link href="/category/writings"><a className="text-muted-foreground hover:text-primary">كتاباتي</a></Link></li>
                <li><Link href="/category/books"><a className="text-muted-foreground hover:text-primary">من بطون الكتب</a></Link></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
