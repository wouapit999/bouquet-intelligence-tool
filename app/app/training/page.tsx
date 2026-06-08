import { GraduationCap } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/separator";
import { courses, adoptionBySector } from "@/data/training";

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Formação & Sensibilização"
        description="Catálogo de cursos e métricas de adoção."
        icon={GraduationCap}
      />

      {/* Courses */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Catálogo de Cursos</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {courses.map((c) => {
            const percentComplete = c.completed > 0 ? Math.round((c.completed / c.enrolled) * 100) : 0;
            return (
              <Card key={c.id}>
                <CardHeader>
                  <CardTitle className="text-base">{c.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {c.durationMinutes} min • {c.track}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1 text-sm">
                      <span>Conclusão</span>
                      <span className="font-medium">{percentComplete}%</span>
                    </div>
                    <Progress value={percentComplete} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {c.completed}/{c.enrolled} completos
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Sector adoption */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Adoção por Sector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {adoptionBySector.map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-sm">{s.label}</span>
                <div className="flex items-center gap-2">
                  <Progress value={s.value} className="w-32" />
                  <span className="text-sm font-medium min-w-[40px]">{s.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
