import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-secondary/30 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">معتز العلقمي</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              مدونة عربية تقدم محتوى متنوع في مختلف المجالات، من الطب والتقنية إلى الفكر والثقافة.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    الرئيسية
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    من أنا
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    تواصل معي
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">معلومات قانونية</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    سياسة الخصوصية
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    شروط الاستخدام
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/sitemap">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    خريطة الموقع
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} معتز العلقمي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
