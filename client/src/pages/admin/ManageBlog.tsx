import AdminLayout from "@/components/admin/AdminLayout";
import { useData } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function ManageBlog() {
  const { blogPosts, deleteBlogPost, isLoadingBlogPosts } = useData();
  const { toast } = useToast();

  const handleDelete = async (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المقال؟")) {
      await deleteBlogPost(id);
      toast({
        title: "تم الحذف",
        description: "تم حذف المقال بنجاح",
      });
    }
  };

  if (isLoadingBlogPosts) {
    return (
      <AdminLayout title="إدارة المدونة">
        <div className="text-center py-20 text-muted-foreground">جاري التحميل...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="إدارة المدونة">
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground">قم بإدارة المقالات والمحتوى المنشور في المدونة</p>
        <Button className="gap-2" data-testid="button-add-blog">
          <Plus className="h-4 w-4" /> كتابة مقال جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المقالات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">العنوان</TableHead>
                <TableHead className="text-right">التاريخ</TableHead>
                <TableHead className="text-right">القسم</TableHead>
                <TableHead className="text-right">مميز</TableHead>
                <TableHead className="text-right">إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogPosts.map((post) => (
                <TableRow key={post.id} data-testid={`row-blog-${post.id}`}>
                  <TableCell className="font-medium max-w-[300px] truncate" title={post.title}>
                    {post.title}
                  </TableCell>
                  <TableCell>{post.date}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{post.category}</Badge>
                  </TableCell>
                  <TableCell>
                    {post.featured ? (
                      <Badge variant="default" className="bg-green-500 hover:bg-green-600">نعم</Badge>
                    ) : (
                      <Badge variant="secondary">لا</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500" data-testid={`button-edit-blog-${post.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-red-500"
                        onClick={() => handleDelete(post.id)}
                        data-testid={`button-delete-blog-${post.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
