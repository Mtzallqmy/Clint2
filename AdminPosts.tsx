import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { notifications } from "@/lib/notifications";
import { Plus, Edit, Trash2, Upload } from "lucide-react";

export default function AdminPosts() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  
  const { data: posts, refetch } = trpc.posts.listAll.useQuery();
  const { data: categories } = trpc.categories.list.useQuery();
  const { data: mediaFiles } = trpc.media.list.useQuery();
  
  const createPost = trpc.posts.create.useMutation({
    onSuccess: () => {
      notifications.success("تم إنشاء المقالة بنجاح!");
      setIsCreateOpen(false);
      refetch();
    },
    onError: (error) => {
      notifications.error("فشل إنشاء المقالة", {
        description: error.message,
      });
    },
  });
  
  const updatePost = trpc.posts.update.useMutation({
    onSuccess: () => {
      notifications.success("تم تحديث المقالة بنجاح!");
      setEditingPost(null);
      refetch();
    },
  });
  
  const deletePost = trpc.posts.delete.useMutation({
    onSuccess: () => {
      notifications.success("تم حذف المقالة بنجاح!");
      refetch();
    },
  });
  
  const uploadMedia = trpc.media.upload.useMutation({
    onSuccess: (data) => {
      notifications.success("تم رفع الملف بنجاح!");
      return data.url;
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result?.toString().split(',')[1];
      if (!base64) return;

      try {
        const result = await uploadMedia.mutateAsync({
          fileName: file.name,
          fileData: base64,
          mimeType: file.type,
        });
        notifications.success("تم رفع الملف", {
          description: `الرابط: ${result.url}`,
        });
      } catch (error) {
        notifications.error("فشل رفع الملف");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      title: formData.get("title") as string,
      slug: formData.get("slug") as string,
      content: formData.get("content") as string,
      excerpt: formData.get("excerpt") as string,
      categoryId: parseInt(formData.get("categoryId") as string),
      status: formData.get("status") as "draft" | "published" | "archived",
      featuredImage: formData.get("featuredImage") as string || undefined,
    };

    if (editingPost) {
      updatePost.mutate({ id: editingPost.id, ...data });
    } else {
      createPost.mutate(data);
    }
  };

  return (
    <div className="container py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">إدارة المقالات</h1>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Upload className="ml-2 h-4 w-4" />
                رفع ملف
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>رفع ملف جديد</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  type="file"
                  onChange={handleFileUpload}
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                />
                {mediaFiles && mediaFiles.length > 0 && (
                  <div className="mt-4">
                    <h3 className="font-semibold mb-2">الملفات المرفوعة:</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {mediaFiles.map((file) => (
                        <div key={file.id} className="p-2 bg-secondary rounded text-sm">
                          <p className="font-medium">{file.fileName}</p>
                          <p className="text-xs text-muted-foreground truncate">{file.fileUrl}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="ml-2 h-4 w-4" />
                مقالة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingPost ? "تعديل المقالة" : "مقالة جديدة"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="title">العنوان</Label>
                  <Input
                    id="title"
                    name="title"
                    defaultValue={editingPost?.title}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="slug">الرابط (Slug)</Label>
                  <Input
                    id="slug"
                    name="slug"
                    defaultValue={editingPost?.slug}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="categoryId">التصنيف</Label>
                  <Select name="categoryId" defaultValue={editingPost?.categoryId?.toString()} required>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر التصنيف" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id.toString()}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="excerpt">المقتطف</Label>
                  <Textarea
                    id="excerpt"
                    name="excerpt"
                    defaultValue={editingPost?.excerpt || ""}
                    rows={3}
                  />
                </div>
                
                <div>
                  <Label htmlFor="content">المحتوى</Label>
                  <Textarea
                    id="content"
                    name="content"
                    defaultValue={editingPost?.content}
                    rows={10}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="featuredImage">رابط الصورة البارزة</Label>
                  <Input
                    id="featuredImage"
                    name="featuredImage"
                    type="url"
                    defaultValue={editingPost?.featuredImage || ""}
                  />
                </div>
                
                <div>
                  <Label htmlFor="status">الحالة</Label>
                  <Select name="status" defaultValue={editingPost?.status || "draft"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">مسودة</SelectItem>
                      <SelectItem value="published">منشور</SelectItem>
                      <SelectItem value="archived">مؤرشف</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingPost ? "تحديث" : "إنشاء"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsCreateOpen(false);
                      setEditingPost(null);
                    }}
                  >
                    إلغاء
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4">
        {posts?.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{post.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {post.slug} • {post.status === "published" ? "منشور" : post.status === "draft" ? "مسودة" : "مؤرشف"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingPost(post);
                      setIsCreateOpen(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      if (confirm("هل أنت متأكد من حذف هذه المقالة؟")) {
                        deletePost.mutate({ id: post.id });
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            {post.excerpt && (
              <CardContent>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
