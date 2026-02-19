import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">من أنا</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>مرحباً بكم</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              أهلاً وسهلاً بكم في مدونتي الشخصية. هذه المدونة هي مساحتي للتعبير عن أفكاري ومشاركة معرفتي في مختلف المجالات.
            </p>
            <p>
              أسعى من خلال هذه المدونة إلى تقديم محتوى عربي ذو جودة عالية، يغطي مواضيع متنوعة من الطب والصيدلة إلى التقنية والفكر والثقافة.
            </p>
            <p>
              أؤمن بأهمية المشاركة المعرفية وتبادل الخبرات، وأتمنى أن تجدوا في هذه المدونة ما يفيدكم ويثري معارفكم.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>رؤيتي</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              أطمح إلى أن تكون هذه المدونة مرجعاً موثوقاً للمحتوى العربي الأصيل، ومنصة للحوار البناء وتبادل الأفكار.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
