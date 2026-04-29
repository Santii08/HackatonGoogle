"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import { Stethoscope, ImagePlus, Send, Mic } from "lucide-react"

interface SymptomInputProps {
  onAnalyze: (symptoms: string) => void
  isAnalyzing: boolean
}

export function SymptomInput({ onAnalyze, isAnalyzing }: SymptomInputProps) {
  const [symptoms, setSymptoms] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (symptoms.trim() && !isAnalyzing) {
      onAnalyze(symptoms)
    }
  }

  return (
    <Card className="overflow-hidden shadow-xl shadow-primary/5">
      {/* Header decorativo */}
      <div className="relative border-b bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 blur" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
              <Stethoscope className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Describe Tus Síntomas</h2>
            <p className="text-sm text-muted-foreground">
              Nuestra IA analizará tus síntomas según tu perfil médico
            </p>
          </div>
        </div>
      </div>
      
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Área de texto mejorada */}
          <div className="relative">
            <Textarea
              placeholder="Describe detalladamente lo que estás experimentando...

Ejemplo: Tengo un dolor de cabeza persistente desde esta mañana, acompañado de mareos leves cuando me levanto rápido."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="min-h-[160px] resize-none rounded-2xl border-2 border-muted bg-muted/30 p-4 text-base transition-all placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-card focus:shadow-lg focus:shadow-primary/5"
              disabled={isAnalyzing}
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{symptoms.length} caracteres</span>
            </div>
          </div>
          
          {/* Acciones */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="gap-2 rounded-full"
                disabled={isAnalyzing}
              >
                <ImagePlus className="h-4 w-4" />
                Imagen
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2 rounded-full"
                disabled={isAnalyzing}
              >
                <Mic className="h-4 w-4" />
                Voz
              </Button>
            </div>
            
            <Button 
              type="submit" 
              size="lg"
              disabled={!symptoms.trim() || isAnalyzing}
              className="gap-2 rounded-full bg-gradient-to-r from-primary to-primary/90 px-8 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              {isAnalyzing ? (
                <>
                  <Spinner className="size-5" />
                  <span>Analizando...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Analizar</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
