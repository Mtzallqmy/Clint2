import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useParams } from "wouter";

export default function CategoryArticles() {
  const params = useParams();
  const subcategory = params.subcategory;

  const getTitle = () => {
    if (subcategory === "general") return "مقالات عامة";
    if (subcategory === "scientific") return "مقالات علمية";
    if (subcategory === "intellectual") return "مقالات فكرية";
    if (subcategory === "analytical") return "مقالات تحليلية";
    return "مقالات";
  };

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold text-primary mb-8">{getTitle()}</h1>
      <p className="text-lg text-muted-foreground mb-12">
        استكشف مجموعة متنوعة من المقالات في هذا التصنيف
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg"></div>
            <CardHeader>
              <CardTitle>مقالة رقم {i}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-3">
                هذا نص تجريبي لوصف المقالة. سيتم استبداله بالمحتوى الفعلي.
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
