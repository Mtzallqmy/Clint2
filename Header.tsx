import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    {
      name: "مقالات",
      href: "/category/articles",
      children: [
        { name: "مقالات عامة", href: "/category/articles/general" },
        { name: "مقالات علمية", href: "/category/articles/scientific" },
        { name: "مقالات فكرية", href: "/category/articles/intellectual" },
        { name: "مقالات تحليلية", href: "/category/articles/analytical" },
      ],
    },
    {
      name: "عالم الطب والصيدلة",
      href: "/category/medicine",
    },
    {
      name: "عالم التقنية",
      href: "/category/tech",
    },
    {
      name: "كتاباتي",
      href: "/category/writings",
      children: [
        { name: "مقالات رأي", href: "/category/writings/opinion" },
        { name: "خواطر", href: "/category/writings/thoughts" },
        { name: "كتابات خاصة", href: "/category/writings/personal" },
      ],
    },
    {
      name: "من بطون الكتب",
      href: "/category/books",
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 text-xl font-bold text-primary hover:text-accent transition-colors">
              معتز العلقمي
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                الرئيسية
              </a>
            </Link>
            
            {categories.map((category) => (
              <div key={category.name} className="relative group">
                <Link href={category.href}>
                  <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                    {category.name}
                  </a>
                </Link>
                
                {category.children && (
                  <div className="absolute right-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white border border-border rounded-lg shadow-lg">
                    <div className="py-2">
                      {category.children.map((child) => (
                        <Link key={child.name} href={child.href}>
                          <a className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary transition-colors">
                            {child.name}
                          </a>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            <Link href="/about">
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                من أنا
              </a>
            </Link>
            
            <Link href="/contact">
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                تواصل معي
              </a>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-3">
            <Link href="/">
              <a className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
                الرئيسية
              </a>
            </Link>
            
            {categories.map((category) => (
              <div key={category.name}>
                <Link href={category.href}>
                  <a className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
                    {category.name}
                  </a>
                </Link>
                
                {category.children && (
                  <div className="mr-4 mt-2 space-y-2">
                    {category.children.map((child) => (
                      <Link key={child.name} href={child.href}>
                        <a className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                          {child.name}
                        </a>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <Link href="/about">
              <a className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
                من أنا
              </a>
            </Link>
            
            <Link href="/contact">
              <a className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
                تواصل معي
              </a>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
