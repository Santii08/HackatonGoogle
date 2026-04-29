"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, AlertTriangle, ArrowRight, ShieldCheck, Brain } from "lucide-react"

export interface AnalysisResponse {
  urgency: "low" | "medium" | "high"
  possibleCause: string
  medicationWarning: string
  recommendation: string
}

interface AnalysisResultProps {
  result: AnalysisResponse
}

const urgencyConfig = {
  low: {
    label: "Urgencia Baja",
    bgClass: "bg-success/10",
    textClass: "text-success",
    borderClass: "border-success/20",
    dotClass: "bg-success",
  },
  medium: {
    label: "Urgencia Media",
    bgClass: "bg-warning/10",
    textClass: "text-warning-foreground",
    borderClass: "border-warning/20",
    dotClass: "bg-warning",
  },
  high: {
    label: "Urgencia Alta",
    bgClass: "bg-danger/10",
    textClass: "text-danger",
    borderClass: "border-danger/20",
    dotClass: "bg-danger",
  },
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  const urgency = urgencyConfig[result.urgency]

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 space-y-4 duration-700">
      <Card className="overflow-hidden shadow-xl shadow-primary/5">
        {/* Header con resultado */}
        <div className="relative border-b bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 blur" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Resultados del Análisis</h2>
                <p className="text-sm text-muted-foreground">Basado en tu perfil médico</p>
              </div>
            </div>
            <Badge 
              className={`${urgency.bgClass} ${urgency.textClass} ${urgency.borderClass} gap-2 rounded-full border px-4 py-2 text-sm font-semibold`}
            >
              <span className={`h-2 w-2 rounded-full ${urgency.dotClass} animate-pulse`} />
              {urgency.label}
            </Badge>
          </div>
        </div>
        
        <CardContent className="space-y-6 p-6">
          {/* Posible Causa */}
          <div className="rounded-2xl bg-muted/40 p-5 transition-all hover:bg-muted/60">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Posible Causa</h3>
            </div>
            <p className="pl-[52px] text-sm leading-relaxed text-muted-foreground">
              {result.possibleCause}
            </p>
          </div>

          {/* Advertencia de Medicamentos */}
          <div className="rounded-2xl border-2 border-destructive/20 bg-destructive/5 p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-destructive">Advertencia de Medicamentos</h3>
            </div>
            <p className="pl-[52px] text-sm leading-relaxed text-foreground/80">
              {result.medicationWarning}
            </p>
          </div>

          {/* Recomendación */}
          <div className="rounded-2xl bg-secondary/5 p-5 transition-all hover:bg-secondary/10">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10">
                <ArrowRight className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Recomendación</h3>
            </div>
            <p className="pl-[52px] text-sm leading-relaxed text-muted-foreground">
              {result.recommendation}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer mejorado */}
      <div className="flex items-start gap-3 rounded-2xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
          <ShieldCheck className="h-4 w-4 text-muted-foreground" />
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Aviso Importante:</strong> Esta información es solo para fines educativos y no constituye un diagnóstico médico. Siempre consulte a un profesional de la salud calificado para obtener consejos médicos personalizados.
        </p>
      </div>
    </div>
  )
}
