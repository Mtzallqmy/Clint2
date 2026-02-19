import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CategoryMedicine() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold text-primary mb-8">عالم الطب والصيدلة</h1>
      <p className="text-lg text-muted-foreground mb-12">
        مقالات طبية وصيدلانية متخصصة
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 rounded-t-lg"></div>
            <CardHeader>
              <CardTitle>مقالة طبية رقم {i}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-3">
                هذا نص تجريبي لوصف المقالة الطبية. سيتم استبداله بالمحتوى الفعلي.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="ghost" className="w-full">اقرأ المزيد</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
