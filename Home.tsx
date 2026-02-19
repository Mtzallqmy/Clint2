import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Stethoscope, Cpu, PenTool, BookMarked } from "lucide-react";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const categories = [
    {
      title: "مقالات",
      description: "مقالات متنوعة في مختلف المجالات",
      icon: BookOpen,
      href: "/category/articles",
      color: "text-blue-600",
    },
    {
      title: "عالم الطب والصيدلة",
      description: "مقالات طبية وصيدلانية متخصصة",
      icon: Stethoscope,
      href: "/category/medicine",
      color: "text-red-600",
    },
    {
      title: "عالم التقنية",
      description: "آخر التطورات في عالم التكنولوجيا",
      icon: Cpu,
      href: "/category/tech",
      color: "text-purple-600",
    },
    {
      title: "كتاباتي",
      description: "خواطر وآراء شخصية",
      icon: PenTool,
      href: "/category/writings",
      color: "text-green-600",
    },
    {
      title: "من بطون الكتب",
      description: "مقتطفات وفوائد من الكتب",
      icon: BookMarked,
      href: "/category/books",
      color: "text-amber-600",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              مرحباً بكم في مدونة معتز العلقمي
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              مدونة عربية تقدم محتوى متنوع وغني في مختلف المجالات، من الطب والتقنية إلى الفكر والثقافة. 
              استكشف مقالاتنا واستفد من المعرفة المشاركة.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-accent">
              <Link href="/category/articles">
                <a>تصفح المقالات</a>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-12">تصنيفات المدونة</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={`h-8 w-8 ${category.color}`} />
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={category.href}>
                      <a>استكشف المزيد</a>
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="container py-16 bg-secondary/30 -mx-4 md:-mx-6 lg:-mx-8 px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">أحدث المقالات</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-t-lg"></div>
              <CardHeader>
                <CardTitle>عنوان المقالة {i}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-3">
                  هذا نص تجريبي لوصف المقالة. سيتم استبداله بالمحتوى الفعلي عند إضافة المقالات.
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="ghost" className="w-full">
                  <a href="#">اقرأ المزيد</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
