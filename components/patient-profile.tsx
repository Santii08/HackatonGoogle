"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Heart, Pill, Shield } from "lucide-react"
import { ProfileEditor } from "./profile-editor"

export interface Patient {
  id: string
  name: string
  age: number
  condition: string
  medications: string[]
}

interface PatientProfileProps {
  patient: Patient
  isSelected?: boolean
  onPatientUpdate?: (patient: Patient) => void
}

export function PatientProfile({ patient, isSelected = false, onPatientUpdate }: PatientProfileProps) {
  return (
    <Card 
      className={`overflow-hidden transition-all duration-300 ${
        isSelected 
          ? "ring-2 ring-primary/50 shadow-xl shadow-primary/5" 
          : "shadow-lg"
      }`}
    >
      {/* Header con gradiente */}
      <div className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-6 py-5">
        <div className="absolute right-4 top-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Shield className="h-4 w-4 text-primary" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-success">
              <span className="text-[10px] font-bold text-success-foreground">OK</span>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{patient.name}</h3>
            <p className="text-sm text-muted-foreground">{patient.age} años</p>
          </div>
        </div>
      </div>
      
      <CardContent className="space-y-5 p-6">
        {/* Condición */}
        <div className="rounded-xl bg-muted/50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
              <Heart className="h-4 w-4 text-destructive" />
            </div>
            <span className="text-sm font-semibold text-foreground">Condición Principal</span>
          </div>
          <p className="pl-10 text-sm text-muted-foreground">
            {patient.condition || "No especificada"}
          </p>
        </div>

        {/* Medicamentos */}
        <div className="rounded-xl bg-muted/50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
              <Pill className="h-4 w-4 text-secondary" />
            </div>
            <span className="text-sm font-semibold text-foreground">Medicamentos Actuales</span>
          </div>
          <div className="flex flex-wrap gap-2 pl-10">
            {patient.medications.length > 0 ? (
              patient.medications.map((med) => (
                <Badge 
                  key={med} 
                  variant="secondary" 
                  className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary hover:bg-secondary/20"
                >
                  {med}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Sin medicamentos registrados</p>
            )}
          </div>
        </div>
        
        {/* Botón de configuración */}
        {onPatientUpdate && (
          <div className="pt-2">
            <ProfileEditor patient={patient} onSave={onPatientUpdate} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
