import AdminLayout from "@/components/admin/AdminLayout";
import { useData } from "@/lib/data-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";

export default function ManageAbout() {
  const { aboutPage, isLoadingAbout, updateAboutPage } = useData();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    titleEn: "",
    description: "",
    descriptionEn: "",
    whoTitle: "",
    whoTitleEn: "",
    whoContent: "",
    whoContentEn: "",
    whyTitle: "",
    whyTitleEn: "",
    card1Title: "",
    card1TitleEn: "",
    card1Desc: "",
    card1DescEn: "",
    card2Title: "",
    card2TitleEn: "",
    card2Desc: "",
    card2DescEn: "",
    card3Title: "",
    card3TitleEn: "",
    card3Desc: "",
    card3DescEn: "",
    card4Title: "",
    card4TitleEn: "",
    card4Desc: "",
    card4DescEn: "",
  });

  useEffect(() => {
    if (aboutPage) {
      setForm({
        title: aboutPage.title,
        titleEn: aboutPage.titleEn,
        description: aboutPage.description,
        descriptionEn: aboutPage.descriptionEn,
        whoTitle: aboutPage.whoTitle,
        whoTitleEn: aboutPage.whoTitleEn,
        whoContent: aboutPage.whoContent,
        whoContentEn: aboutPage.whoContentEn,
        whyTitle: aboutPage.whyTitle,
        whyTitleEn: aboutPage.whyTitleEn,
        card1Title: aboutPage.card1Title,
        card1TitleEn: aboutPage.card1TitleEn,
        card1Desc: aboutPage.card1Desc,
        card1DescEn: aboutPage.card1DescEn,
        card2Title: aboutPage.card2Title,
        card2TitleEn: aboutPage.card2TitleEn,
        card2Desc: aboutPage.card2Desc,
        card2DescEn: aboutPage.card2DescEn,
        card3Title: aboutPage.card3Title,
        card3TitleEn: aboutPage.card3TitleEn,
        card3Desc: aboutPage.card3Desc,
        card3DescEn: aboutPage.card3DescEn,
        card4Title: aboutPage.card4Title,
        card4TitleEn: aboutPage.card4TitleEn,
        card4Desc: aboutPage.card4Desc,
        card4DescEn: aboutPage.card4DescEn,
      });
    }
  }, [aboutPage]);

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!form.title || !form.titleEn) {
      toast({ title: "خطأ", description: "يرجى ملء العنوان بالعربية والإنجليزية", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      await updateAboutPage(form);
      toast({ title: "تم الحفظ", description: "تم تحديث صفحة من نحن بنجاح" });
    } catch {
      toast({ title: "خطأ", description: "حدث خطأ أثناء الحفظ", variant: "destructive" });
    }
    setSaving(false);
  };

  if (isLoadingAbout) {
    return (
      <AdminLayout title="إدارة صفحة من نحن">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="إدارة صفحة من نحن">
      <div className="space-y-6 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">العنوان والوصف الرئيسي</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>العنوان (عربي)</Label>
                <Input value={form.title} onChange={e => update("title", e.target.value)} placeholder="من نحن" data-testid="input-about-title" />
              </div>
              <div className="space-y-2">
                <Label>العنوان (إنجليزي)</Label>
                <Input value={form.titleEn} onChange={e => update("titleEn", e.target.value)} placeholder="About Us" data-testid="input-about-title-en" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الوصف (عربي)</Label>
                <Textarea value={form.description} onChange={e => update("description", e.target.value)} rows={3} data-testid="input-about-desc" />
              </div>
              <div className="space-y-2">
                <Label>الوصف (إنجليزي)</Label>
                <Textarea value={form.descriptionEn} onChange={e => update("descriptionEn", e.target.value)} rows={3} data-testid="input-about-desc-en" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading">قسم الهوية (من نحن)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>عنوان القسم (عربي)</Label>
                <Input value={form.whoTitle} onChange={e => update("whoTitle", e.target.value)} data-testid="input-who-title" />
              </div>
              <div className="space-y-2">
                <Label>عنوان القسم (إنجليزي)</Label>
                <Input value={form.whoTitleEn} onChange={e => update("whoTitleEn", e.target.value)} data-testid="input-who-title-en" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>المحتوى (عربي)</Label>
                <Textarea value={form.whoContent} onChange={e => update("whoContent", e.target.value)} rows={5} data-testid="input-who-content" />
              </div>
              <div className="space-y-2">
                <Label>المحتوى (إنجليزي)</Label>
                <Textarea value={form.whoContentEn} onChange={e => update("whoContentEn", e.target.value)} rows={5} data-testid="input-who-content-en" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading">قسم لماذا تختارنا</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>عنوان القسم (عربي)</Label>
                <Input value={form.whyTitle} onChange={e => update("whyTitle", e.target.value)} data-testid="input-why-title" />
              </div>
              <div className="space-y-2">
                <Label>عنوان القسم (إنجليزي)</Label>
                <Input value={form.whyTitleEn} onChange={e => update("whyTitleEn", e.target.value)} data-testid="input-why-title-en" />
              </div>
            </div>
          </CardContent>
        </Card>

        {[1, 2, 3, 4].map((num) => (
          <Card key={num}>
            <CardHeader>
              <CardTitle className="font-heading">البطاقة {num}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>العنوان (عربي)</Label>
                  <Input
                    value={(form as any)[`card${num}Title`]}
                    onChange={e => update(`card${num}Title`, e.target.value)}
                    data-testid={`input-card${num}-title`}
                  />
                </div>
                <div className="space-y-2">
                  <Label>العنوان (إنجليزي)</Label>
                  <Input
                    value={(form as any)[`card${num}TitleEn`]}
                    onChange={e => update(`card${num}TitleEn`, e.target.value)}
                    data-testid={`input-card${num}-title-en`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الوصف (عربي)</Label>
                  <Textarea
                    value={(form as any)[`card${num}Desc`]}
                    onChange={e => update(`card${num}Desc`, e.target.value)}
                    rows={3}
                    data-testid={`input-card${num}-desc`}
                  />
                </div>
                <div className="space-y-2">
                  <Label>الوصف (إنجليزي)</Label>
                  <Textarea
                    value={(form as any)[`card${num}DescEn`]}
                    onChange={e => update(`card${num}DescEn`, e.target.value)}
                    rows={3}
                    data-testid={`input-card${num}-desc-en`}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex justify-end pb-8">
          <Button onClick={handleSave} disabled={saving} size="lg" className="gap-2" data-testid="button-save-about">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
