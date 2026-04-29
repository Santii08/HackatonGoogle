"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Settings2, X, Plus, User, Calendar, Heart, Pill } from "lucide-react"
import type { Patient } from "./patient-profile"

interface ProfileEditorProps {
  patient: Patient
  onSave: (patient: Patient) => void
}

export function ProfileEditor({ patient, onSave }: ProfileEditorProps) {
  const [open, setOpen] = useState(false)
  const [editedPatient, setEditedPatient] = useState<Patient>(patient)
  const [newMedication, setNewMedication] = useState("")

  const handleOpen = (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen) {
      setEditedPatient(patient)
      setNewMedication("")
    }
  }

  const handleSave = () => {
    onSave(editedPatient)
    setOpen(false)
  }

  const addMedication = () => {
    if (newMedication.trim() && !editedPatient.medications.includes(newMedication.trim())) {
      setEditedPatient({
        ...editedPatient,
        medications: [...editedPatient.medications, newMedication.trim()],
      })
      setNewMedication("")
    }
  }

  const removeMedication = (med: string) => {
    setEditedPatient({
      ...editedPatient,
      medications: editedPatient.medications.filter((m) => m !== med),
    })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addMedication()
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="w-full gap-2 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 text-primary transition-all hover:border-primary hover:bg-primary/10"
        >
          <Settings2 className="h-4 w-4" />
          Configurar Perfil
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="space-y-3 pb-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20">
            <User className="h-7 w-7 text-primary-foreground" />
          </div>
          <div className="text-center">
            <DialogTitle className="text-xl">Configurar Perfil</DialogTitle>
            <DialogDescription className="mt-1">
              Actualiza tu información para recibir recomendaciones personalizadas
            </DialogDescription>
          </div>
        </DialogHeader>

        <FieldGroup className="space-y-5 py-2">
          <Field>
            <FieldLabel htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
              <User className="h-4 w-4 text-muted-foreground" />
              Nombre completo
            </FieldLabel>
            <Input
              id="name"
              value={editedPatient.name}
              onChange={(e) =>
                setEditedPatient({ ...editedPatient, name: e.target.value })
              }
              placeholder="Tu nombre"
              className="mt-2 rounded-xl"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="age" className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Edad
            </FieldLabel>
            <Input
              id="age"
              type="number"
              min={1}
              max={120}
              value={editedPatient.age}
              onChange={(e) =>
                setEditedPatient({
                  ...editedPatient,
                  age: parseInt(e.target.value) || 0,
                })
              }
              placeholder="Tu edad"
              className="mt-2 rounded-xl"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="condition" className="flex items-center gap-2 text-sm font-medium">
              <Heart className="h-4 w-4 text-muted-foreground" />
              Condición médica principal
            </FieldLabel>
            <Input
              id="condition"
              value={editedPatient.condition}
              onChange={(e) =>
                setEditedPatient({ ...editedPatient, condition: e.target.value })
              }
              placeholder="Ej: Diabetes tipo 2, Hipertensión"
              className="mt-2 rounded-xl"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="medications" className="flex items-center gap-2 text-sm font-medium">
              <Pill className="h-4 w-4 text-muted-foreground" />
              Medicamentos actuales
            </FieldLabel>
            <div className="mt-2 space-y-3">
              <div className="flex gap-2">
                <Input
                  id="medications"
                  value={newMedication}
                  onChange={(e) => setNewMedication(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Nombre del medicamento"
                  className="rounded-xl"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={addMedication}
                  disabled={!newMedication.trim()}
                  className="shrink-0 rounded-xl"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {editedPatient.medications.length > 0 ? (
                <div className="flex flex-wrap gap-2 rounded-xl bg-muted/50 p-3">
                  {editedPatient.medications.map((med) => (
                    <Badge
                      key={med}
                      variant="secondary"
                      className="gap-1.5 rounded-full bg-secondary/10 pl-3 pr-1.5 text-secondary"
                    >
                      {med}
                      <button
                        type="button"
                        onClick={() => removeMedication(med)}
                        className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-secondary/20"
                        aria-label={`Eliminar ${med}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-muted/50 p-3 text-center text-sm text-muted-foreground">
                  No hay medicamentos registrados
                </p>
              )}
            </div>
          </Field>
        </FieldGroup>

        <DialogFooter className="gap-2 pt-4 sm:gap-2">
          <Button variant="outline" onClick={() => setOpen(false)} className="rounded-xl">
            Cancelar
          </Button>
          <Button 
            onClick={handleSave} 
            className="rounded-xl bg-gradient-to-r from-primary to-primary/90 shadow-lg shadow-primary/25"
          >
            Guardar cambios
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
